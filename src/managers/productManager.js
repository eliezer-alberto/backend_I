const fs = require('fs').promises; 

class ProductManager {
    constructor(path) {
        this.path = path;
    }

    async getProducts() {
        try {
            const data = await fs.readFile(this.path, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    async addProduct({ title, description, code, price, stock, category, thumbnails = [] }) {
        if (!title || !description || !code || !price || !stock || !category) {
            return { error: "Todos los campos son obligatorios, excepto thumbnails" };
        }

        const products = await this.getProducts();

        if (products.some(p => p.code === code)) {
            return { error: `El código ${code} ya está en uso` };
        }

        const newProduct = {
            id: products.length > 0 ? products[products.length - 1].id + 1 : 1,
            title,
            description,
            code,
            price,
            status: true,
            stock,
            category,
            thumbnails
        };

        products.push(newProduct);
        await fs.writeFile(this.path, JSON.stringify(products, null, 2)); 
        return newProduct;
    }

    async getProductById(id) {
        const products = await this.getProducts();
        const product = products.find(p => p.id === id);
        return product || { error: "Producto no encontrado" };
    }

    async updateProduct(id, updateData) {
        const products = await this.getProducts();
        const index = products.findIndex(p => p.id === id);

        if (index === -1) return { error: "No se encontró el producto para actualizar" };

        const { id: _, ...safeData } = updateData; 
        
        products[index] = { ...products[index], ...safeData };

        await fs.writeFile(this.path, JSON.stringify(products, null, 2));
        return products[index];
    }

    async deleteProduct(id) {
        const products = await this.getProducts();
        const filteredProducts = products.filter(p => p.id !== id); 

        if (products.length === filteredProducts.length) {
            return { error: "No se encontró el producto para eliminar" };
        }

        await fs.writeFile(this.path, JSON.stringify(filteredProducts, null, 2));
        return { message: "Producto eliminado correctamente" };
    }
}

module.exports = ProductManager;