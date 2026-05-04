from sqlmodel import SQLModel, Session, create_engine
from app.core.config import settings
# Importamos los modelos para que SQLModel los registre
from app.models.user import Usuario  # noqa: F401
from app.models import (             # noqa: F401
    Categoria, 
    Producto, 
    Ingrediente, 
    ProductoCategoria, 
    ProductoIngrediente
)

DATABASE_URL = str(settings.DATABASE_URL)

engine = create_engine(
    DATABASE_URL, 
    echo=True, 
    connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {}, 
    pool_pre_ping=True
)

def create_db_and_tables() -> None:
    """
    Crea todas las tablas definidas en los modelos importados.
    """
    print(f"Intentando conectar a: {DATABASE_URL}")
    try:
        SQLModel.metadata.create_all(engine)
        print("Tablas creadas exitosamente en Postgres.")
    except Exception as e:
        print(f"Error crítico al crear tablas: {e}")

def get_session():
    """
    Generador de sesiones para FastAPI.
    """
    with Session(engine) as session:
        yield session