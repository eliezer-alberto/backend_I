# Programación Backend I - Entrega N° 2 (Vistas y Sockets)

Este proyecto ha evolucionado de una API REST básica a una plataforma con **vistas dinámicas** y **comunicación en tiempo real**, permitiendo una gestión más fluida de productos.

## 🛠️ Tecnologías utilizadas

- **Node.js & Express**: Base del servidor.
- **Handlebars**: Motor de plantillas para renderizar las vistas del servidor.
- **Socket.io**: Implementación de WebSockets para comunicación bidireccional en tiempo real.
- **File System (fs)**: Persistencia de datos en archivos JSON.

## 📁 Estructura del Proyecto

- `/src/managers`: Lógica de persistencia (`ProductManager` y `CartManager`).
- `/src/routes`: Routers para API (`/api/products`, `/api/carts`) y Vistas.
- `/src/views`: Plantillas de Handlebars (`home`, `realTimeProducts`, `layouts`).
- `/src/public`: Archivos estáticos (CSS y JS del lado del cliente para Sockets).
- `/src/data`: Archivos JSON de almacenamiento.

## 📂 Estructura de Vistas

- `src/views/home.handlebars`: Galería estática de productos con diseño de tarjetas (CSS Grid).
- `src/views/realTimeProducts.handlebars`: Panel dinámico con formulario y actualización vía Sockets.

## 🔌 Endpoints de Vistas

- **GET `/`**: Lista de productos estática (renderizada con Handlebars).
- **GET `/realtimeproducts`**: Lista de productos dinámica que se actualiza automáticamente mediante Sockets al agregar o eliminar productos.

## 💡 Funcionalidades de Sockets

- **Actualización Sincronizada**: Al crear un producto desde el formulario en la web o mediante **Postman (HTTP)**, la lista se actualiza instantáneamente para todos los clientes conectados.
- **Integración total**: Se inyectó el servidor de Sockets en el router de productos para permitir que las peticiones HTTP disparen eventos de WebSockets.

## 🚀 Instalación y Ejecución

1. Clonar el repositorio.
2. Ejecutar `npm install`.
3. Iniciar el servidor:
   ```bash
   npm run dev
   ```
4. Acceder a http://localhost:8080 para la vista estática o a http://localhost:8080/realtimeproducts para la vista en tiempo real.

Desarrollado por Eliezer Alberto para el Curso de Backend I de Coderhouse.
