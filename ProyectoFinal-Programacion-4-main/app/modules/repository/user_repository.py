from app.core.repository import BaseRepository
from app.models.user import Usuario
from sqlmodel import select
from typing import List

class UserRepository(BaseRepository[Usuario]):
    def __init__(self, session):
        super().__init__(model=Usuario, session=session)

    # --- BUSCAR POR NOMBRE DE USUARIO (Para el Login) ---
    def get_by_username(self, username: str) -> Usuario | None:
        statement = select(self.model).where(self.model.username == username)
        return self.session.exec(statement).first()

    # --- BUSCAR POR ID (Para Update y Delete) ---
    def get_by_id(self, user_id: int) -> Usuario | None:
        return self.session.get(self.model, user_id)

    # --- LISTAR TODOS LOS USUARIOS ---
    def get_all(self) -> List[Usuario]:
        statement = select(self.model)
        return self.session.exec(statement).all()

    # --- AGREGAR UN NUEVO USUARIO ---
    def add(self, user: Usuario) -> None:
        self.session.add(user)

    # --- ELIMINAR UN USUARIO ---
    def delete(self, user: Usuario) -> None:
        self.session.delete(user)