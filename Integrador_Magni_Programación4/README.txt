Instalación y Configuración
Siga estos pasos para configurar el entorno de desarrollo local:

Clonar el repositorio e ingresar a la carpeta del frontend.

Instalar las dependencias necesarias:
Utilizamos npm para gestionar los paquetes de React, TypeScript, Tailwind, Recharts y las librerías de iconos:
npm install

Configuración de Variables de Envío:
Cree un archivo .env en la raíz de la carpeta frontend y defina la URL de conexión con el backend de FastAPI:
VITE_API_URL=http://localhost:8000

Ejecutar el proyecto:
Inicie el servidor de desarrollo de Vite:
npm run dev