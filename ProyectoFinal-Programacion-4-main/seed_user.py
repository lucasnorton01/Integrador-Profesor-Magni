from sqlmodel import Session, create_engine
from app.models.user import Usuario
from app.core.config import settings 

engine = create_engine(settings.DATABASE_URL)

def create_initial_user():
    with Session(engine) as session:
        # Creamos tu usuario personalizado
        nuevo_usuario = Usuario(
            username="admin", 
            password="Programacion4"
        )
        session.add(nuevo_usuario)
        session.commit()
        print("¡Usuario creado con éxito!")

if __name__ == "__main__":
    create_initial_user()