const { Router } = require('express');
const CartManager = require('../managers/cartManager');

const router = Router();
const cartManager = new CartManager('./src/data/carts.json');

router.post('/', async (req, res) => {
    const newCart = await cartManager.createCart();
    res.status(201).json({ status: "success", payload: newCart });
});

router.get('/:cid', async (req, res) => {
    const cid = parseInt(req.params.cid);
    const cart = await cartManager.getCartById(cid);
    
    if (cart.error) return res.status(404).json(cart);
    res.json({ status: "success", payload: cart.products });
});

router.post('/:cid/product/:pid', async (req, res) => {
    const cid = parseInt(req.params.cid);
    const pid = parseInt(req.params.pid);
    
    const result = await cartManager.addProductToCart(cid, pid);
    
    if (result.error) return res.status(404).json(result);
    res.json({ status: "success", payload: result });
});

module.exports = router;