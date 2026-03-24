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
        const cart = await cartModel.findById(req.params.cid);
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

        const productIndex = cart.products.findIndex(p => p.product.toString() === pid);

        if (productIndex !== -1) {
            cart.products[productIndex].quantity += 1;
        } else {
            cart.products.push({ product: pid, quantity: 1 });
        }

        await cart.save();
        res.json({ status: "success", message: "Producto agregado al carrito", payload: cart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

module.exports = router;