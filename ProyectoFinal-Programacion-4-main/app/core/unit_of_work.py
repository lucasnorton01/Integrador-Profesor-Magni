from sqlmodel import Session
# Importamos los repositorios necesarios para que el UoW los gestione
from app.modules.repository.user_repository import UserRepository
from app.modules.categorias.repository import CategoriaRepository
from app.modules.productos.repository import ProductoRepository
from app.modules.ingredientes.repository import IngredienteRepository

class UnitOfWork:
    """
    Gestiona el ciclo de vida de la transacción de base de datos.

    Uso en servicios:
        with uow:
            uow.categorias.add(categoria)
            uow.productos.add(producto)
        # commit automático si no hay excepción
        # rollback automático si hay excepción

    El UoW es la única capa que llama a commit() y rollback().
    Los repositorios solo llaman a flush() para obtener IDs en memoria.
    """

    def __init__(self, session: Session) -> None:
        """
        Inicializa el UnitOfWork con una sesión activa de base de datos.

        Args:
            session (Session): Instancia de SQLModel/SQLAlchemy Session.
        """
        self._session = session

    def __enter__(self) -> "UnitOfWork":
        """Retorna la propia instancia para operar dentro del bloque."""
        # --- MEJORA: Inicializamos los repositorios con la sesión activa ---
        # Al asignar UserRepository a self.usuarios, habilitamos el uso de uow.usuarios
        self.usuarios = UserRepository(self._session)
        self.categorias = CategoriaRepository(self._session)
        self.productos = ProductoRepository(self._session)
        self.ingredientes = IngredienteRepository(self._session)
        return self

    def __exit__(self, exc_type, exc_val, exc_tb) -> None:
        """
        Controla automáticamente la transacción:
        - Si no hubo excepción → commit()
        - Si hubo excepción → rollback()
        """
        try:
            if exc_type is None:
                self._session.commit()
            else:
                self._session.rollback()
        finally:
            # Cerramos la sesión siempre, sin importar si hubo éxito o error
            self._session.close()

    def commit(self) -> None:
        """Ejecuta un commit explícito."""
        self._session.commit()

    def rollback(self) -> None:
        """Ejecuta un rollback explícito."""
        self._session.rollback()