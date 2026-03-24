const { Router } = require('express');
const productModel = require('../models/product.model'); 
const router = Router();

const emitUpdate = async (req) => {
    const io = req.app.get('socketio');
    const products = await productModel.find().lean();
    io.emit('updateProducts', products);
};

router.get('/', async (req, res) => {
    try {
        let { limit = 10, page = 1, sort, query } = req.query;
        let filter = query ? { category: query } : {};
        const options = { limit: parseInt(limit), page: parseInt(page), lean: true };
        if (sort) options.sort = { price: sort === 'asc' ? 1 : -1 };

        const result = await productModel.paginate(filter, options);
        res.json({ status: "success", payload: result });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const result = await productModel.create(req.body); 
        await emitUpdate(req);
        res.status(201).json({ status: "success", payload: result });
    } catch (error) {
        res.status(400).json({ status: "error", message: error.message });
    }
});

router.delete('/:pid', async (req, res) => {
    try {
        await productModel.findByIdAndDelete(req.params.pid);
        await emitUpdate(req);
        res.json({ status: "success", message: "Producto eliminado" });
    } catch (error) {
        res.status(400).json({ status: "error", message: error.message });
    }
});

module.exports = router;