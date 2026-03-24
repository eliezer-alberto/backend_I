# 🛒 Programación Backend I - Entrega Final (E-Commerce con MongoDB)

Este proyecto es una plataforma de Backend para un E-Commerce desarrollada con **Node.js**, **Express** y **MongoDB Atlas**, utilizando **Handlebars** para el renderizado de vistas y **SweetAlert2** para una experiencia de usuario moderna y fluida.

## 🛠️ Tecnologías utilizadas

- **Node.js & Express**: Base del servidor y ruteo.
- **MongoDB Atlas & Mongoose**: Base de datos NoSQL y modelado de datos (Schemas).
- **Handlebars**: Motor de plantillas para renderizar las vistas del lado del servidor.
- **Mongoose-Paginate-V2**: Implementación de paginación profesional en el catálogo de productos.
- **SweetAlert2**: Biblioteca de alertas dinámicas para el feedback de usuario (UX).

## 📁 Estructura del Proyecto

- `/src/models`: Definición de Schemas para `products` y `carts` (Mongoose).
- `/src/routes`: Routers para API (`/api/products`, `/api/carts`) y navegación de vistas.
- `/src/views`: Plantillas de Handlebars (`home`, `cart`, `layouts`).
- `/src/public`: Archivos estáticos y scripts de cliente.

## 🛍️ Funcionalidades del Carrito (Lógica Avanzada)

- **Persistencia en la Nube**: Gestión de carritos en MongoDB con soporte de `populate` para vincular productos.
- **Agrupación Inteligente**: El sistema detecta si un producto ya existe en el carrito e incrementa su `quantity` automáticamente en lugar de duplicar filas.
- **Borrado de Productos**:
  - **Individual**: Eliminación de un ítem específico validando IDs de productos poblados.
  - **Total**: Función para vaciar el carrito por completo.
- **Feedback Visual**: Implementación de **SweetAlert2** (Toasts y Modales) para notificar agregados y eliminaciones sin recargar la página.

## 📦 Catálogo de Productos

- **Paginación Dinámica**: La Home cuenta con botones de navegación (Anterior/Siguiente) y control de páginas según la cantidad de stock.
- **Diseño Responsive**: Tarjetas de productos estilizadas con CSS.

## 🔌 Endpoints Principales

- **GET `/`**: Catálogo de productos con paginación.
- **GET `/carts/:cid`**: Vista del carrito del usuario.
- **POST `/api/carts/:cid/product/:pid`**: Agregar o incrementar cantidad de un producto.
- **DELETE `/api/carts/:cid/products/:pid`**: Quitar un producto del carrito.
- **DELETE `/api/carts/:cid`**: Vaciar carrito.

## 🚀 Instalación y Ejecución

1. Clonar el repositorio.
2. Ejecutar `npm install`.
3. Iniciar el servidor:
   ```bash
   node src/app.js
   ```
4. Acceder a http://localhost:8080 para navegar por el catálogo.

Desarrollado por Eliezer Alberto para el Curso de Backend I de Coderhouse.
