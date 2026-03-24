const { Router } = require('express');
const cartModel = require('../models/cart.model');

const router = Router();

router.post('/', async (req, res) => {
    try {
        const result = await cartModel.create({ products: [] });
        res.status(201).json({ status: "success", payload: result });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

router.get('/:cid', async (req, res) => {
    try {
        const cart = await cartModel.findById(req.params.cid).populate('products.product').lean();
        if (!cart) return res.status(404).json({ status: "error", message: "Carrito no encontrado" });
        res.json({ status: "success", payload: cart });
    } catch (error) {
        res.status(400).json({ status: "error", message: "ID de carrito inválido" });
    }
});

router.post('/:cid/product/:pid', async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const cart = await cartModel.findById(cid);
        
        if (!cart) return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

        const productIndex = cart.products.findIndex(p => {
            const idEnCarrito = p.product._id ? p.product._id.toString() : p.product.toString();
            return idEnCarrito === pid;
        });

        if (productIndex !== -1) {
            cart.products[productIndex].quantity += 1;
        } else {
            cart.products.push({ product: pid, quantity: 1 });
        }

        await cart.save();
        res.json({ status: "success", message: "Producto actualizado en el carrito", payload: cart });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", message: error.message });
    }
});

router.delete('/:cid/products/:pid', async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const cart = await cartModel.findById(cid);
        if (!cart) return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

        const productIndex = cart.products.findIndex(item => {
            if (!item.product) return false; 
            
            const productId = item.product._id ? item.product._id.toString() : item.product.toString();
            return productId === pid;
        });

        if (productIndex !== -1) {
            cart.products.splice(productIndex, 1);
            await cart.save();
            res.json({ status: "success", message: "Producto eliminado" });
        } else {
            res.status(404).json({ status: "error", message: "Producto no encontrado" });
        }
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

router.delete('/:cid', async (req, res) => {
    try {
        await cartModel.findByIdAndUpdate(req.params.cid, { products: [] }, { returnDocument: 'after' });
        res.json({ status: "success", message: "Carrito vaciado" });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

router.delete('/:cid', async (req, res) => {
    try {
        const result = await cartModel.findByIdAndUpdate(req.params.cid, { products: [] }, { new: true });
        res.json({ status: "success", message: "Carrito vaciado", payload: result });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

router.put('/:cid/products/:pid', async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const { quantity } = req.body;
        const cart = await cartModel.findById(cid);
        const productIndex = cart.products.findIndex(p => p.product.toString() === pid);
        if (productIndex !== -1) {
            cart.products[productIndex].quantity = quantity;
            await cart.save();
            res.json({ status: "success", message: "Cantidad actualizada", payload: cart });
        } else {
            res.status(404).json({ status: "error", message: "Producto no en carrito" });
        }
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

module.exports = router;