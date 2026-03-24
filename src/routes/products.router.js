const { Router } = require('express');
const ProductManager = require('../managers/ProductManager');

const router = Router();
const productManager = new ProductManager('./src/data/products.json');

const emitUpdate = async (req) => {
    const io = req.app.get('socketio');
    const products = await productManager.getProducts();
    io.emit('updateProducts', products);
};

router.get('/', async (req, res) => {
    const products = await productManager.getProducts();
    res.json({ status: "success", payload: products });
});

router.get('/:pid', async (req, res) => {
    const pid = parseInt(req.params.pid);
    const product = await productManager.getProductById(pid);
    
    if (product.error) return res.status(404).json(product);
    res.json({ status: "success", payload: product });
});

router.post('/', async (req, res) => {
    const result = await productManager.addProduct(req.body);
    
    if (result.error) return res.status(400).json(result);

    await emitUpdate(req);

    res.status(201).json({ status: "success", payload: result });
});

router.put('/:pid', async (req, res) => {
    const pid = parseInt(req.params.pid);
    const result = await productManager.updateProduct(pid, req.body);
    
    if (result.error) return res.status(404).json(result);

    await emitUpdate(req);

    res.json({ status: "success", payload: result });
});

router.delete('/:pid', async (req, res) => {
    const pid = parseInt(req.params.pid);
    const result = await productManager.deleteProduct(pid);
    
    if (result.error) return res.status(404).json(result);

    await emitUpdate(req);

    res.json({ status: "success", payload: result });
});

module.exports = router;