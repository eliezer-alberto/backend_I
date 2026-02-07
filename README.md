# Programación Backend I - Entrega N° 1

Este proyecto es una API REST desarrollada con **Node.js** y **Express** para la gestión de productos y carritos de compra de un e-commerce.

## 🛠️ Tecnologías utilizadas

- **Node.js**: Entorno de ejecución.
- **Express**: Framework para el servidor web y manejo de rutas.
- **File System (fs)**: Persistencia de datos en archivos JSON.
- **Nodemon**: Herramienta de desarrollo para reinicio automático.

## 📁 Estructura del Proyecto

- `/src/managers`: Contiene la lógica de persistencia (`ProductManager` y `CartManager`).
- `/src/routes`: Definición de los endpoints utilizando Express Router.
- `/src/data`: Archivos JSON donde se almacena la información.
- `app.js`: Punto de entrada del servidor.

## 🚀 Instalación y Ejecución

1. Clonar el repositorio.
2. Ejecutar `npm install` para instalar las dependencias.
3. Iniciar el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```
4. El servidor escuchará en el puerto 8080.
