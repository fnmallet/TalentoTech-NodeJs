# Catálogo de productos

El proyecto consiste en un servidor web con Node.js y Express que además expone una API para consultar, crear y eliminar productos almacenados en Firestore. Incluye una interfaz sencilla donde se puede interactuar con la API.

## Requisitos

- Node.js y npm. El desarrollo se hizo con Node.js 24.
- Un proyecto de Firebase con Firestore.

## Instalación y configuración

1. Instalar las dependencias:

   ```sh
   npm install
   ```

2. Crear un archivo `.env` en la raíz del proyecto con la configuración de Firebase y una clave para JWT. Las variables a configurar son las siguientes:

   ```env
   HOST
   PORT
   JWT_SECRET_KEY
   FIREBASE_API_KEY
   FIREBASE_AUTH_DOMAIN
   FIREBASE_PROJECT_ID
   FIREBASE_STORAGE_BUCKET
   FIREBASE_MESSAGING_SENDER_ID
   FIREBASE_APP_ID
   ```

   La API utiliza la colección `products` y cada producto para mostrarse correctamente en la interfaz debería tener además del id los atributos `name` (string), `price` (double), `discount` (double) y `description` (string).

3. Iniciar el servidor:

   ```
   npm start
   ```

4. Ingresar a la página provista por el servidor web con la url definida por el host y el puerto configurados en las variables de entorno.

## Usuario de prueba

El inicio de sesión usa un único usuario hardcodeado en el servidor:

Usuario: `admin@gmail.com`

Contraseña: `123456`

Al iniciar sesión se genera un JWT con una vigencia de una hora.

## Endpoints

Para crear o eliminar productos hay que incluir en el encabezado el Bearer token obtenido en el inicio de sesión.

| Método | Ruta | Autenticación | Descripción |
| --- | --- | --- | --- |
| `POST` | `/auth/login` | No | Inicia sesión y devuelve un token. |
| `GET` | `/api/products` | No | Lista los productos. |
| `GET` | `/api/products/:id` | No | Consulta un producto por su ID de Firestore. |
| `POST` | `/api/products/create` | Sí | Crea un producto. |
| `DELETE` | `/api/products/:id` | Sí | Elimina un producto por su ID de Firestore. |
