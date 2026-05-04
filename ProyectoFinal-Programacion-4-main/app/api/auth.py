from fastapi import APIRouter, HTTPException, Depends, status
from typing import List
from sqlmodel import Session
from app.models.user import Usuario  
from app.core.unit_of_work import UnitOfWork 
from app.core.database import get_session

router = APIRouter() 

# Dependencia para obtener el Unit of Work vinculado a la sesión actual
def get_uow(session: Session = Depends(get_session)):
    return UnitOfWork(session)

# --- LOGIN ---
@router.post("/login")
async def login(datos: Usuario, uow: UnitOfWork = Depends(get_uow)):
    with uow:
        # Buscamos al usuario por su username
        user = uow.usuarios.get_by_username(datos.username)
        
        # Verificamos existencia y coincidencia de contraseña en texto plano (temporal)
        if not user or user.password != datos.password:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED, 
                detail="Credenciales incorrectas"
            )
        
        # Retornamos un token simbólico para que el frontend pueda guardarlo
        return {
            "access_token": "token-falso-de-prueba", 
            "token_type": "bearer",
            "user": user.username
        }

# --- CREATE (Registro) ---
@router.post("/usuarios", status_code=status.HTTP_201_CREATED)
async def create_user(user_input: Usuario, uow: UnitOfWork = Depends(get_uow)):
    with uow:
        # 1. Validar si el nombre de usuario ya está tomado
        existing = uow.usuarios.get_by_username(user_input.username)
        if existing:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST, 
                detail="El nombre de usuario ya existe"
            )
        
        # 2. SOLUCIÓN AL ERROR DE ID: Creamos una nueva instancia
        # Al no pasarle el campo 'id', SQLAlchemy no envía un 0 o Null manual,
        # permitiendo que la secuencia de la DB (usuario_id_seq) funcione sola.
        nuevo_usuario = Usuario(
            username=user_input.username,
            password=user_input.password
        )
        
        uow.usuarios.add(nuevo_usuario)
        uow.commit() 
        return {"message": "Usuario creado con éxito", "username": nuevo_usuario.username}

# --- READ (Listar todos) ---
@router.get("/usuarios", response_model=List[Usuario])
async def get_users(uow: UnitOfWork = Depends(get_uow)):
    with uow:
        return uow.usuarios.get_all()

# --- UPDATE ---
@router.put("/usuarios/{user_id}")
async def update_user(user_id: int, user_data: Usuario, uow: UnitOfWork = Depends(get_uow)):
    with uow:
        current_user = uow.usuarios.get_by_id(user_id)
        if not current_user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, 
                detail="Usuario no encontrado"
            )
        
        current_user.username = user_data.username
        current_user.password = user_data.password
        uow.commit()
        return {"message": "Usuario actualizado correctamente"}

# --- DELETE ---
@router.delete("/usuarios/{user_id}")
async def delete_user(user_id: int, uow: UnitOfWork = Depends(get_uow)):
    with uow:
        user = uow.usuarios.get_by_id(user_id)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, 
                detail="Usuario no encontrado"
            )
        
        uow.usuarios.delete(user)
        uow.commit()
        return {"message": "Usuario eliminado con éxito"}