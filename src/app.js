const express = require('express');
const { engine } = require('express-handlebars');
const { Server } = require('socket.io');
const path = require('path');
const mongoose = require('mongoose'); 
const productsRouter = require('./routes/products.router');
const cartsRouter = require('./routes/carts.router');
const productModel = require('./models/product.model');

const app = express();
const PORT = 8080;

const MONGO_URL = "mongodb+srv://admin:admin123@cluster0.gdohndv.mongodb.net/entrega_final?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(MONGO_URL)
    .then(() => console.log('✅ Conectado a MongoDB Atlas'))
    .catch(err => console.error('❌ Error al conectar a MongoDB:', err));

app.use(express.static(path.join(__dirname, 'public')));
app.engine('handlebars', engine({
    helpers: {
        multiply: (a, b) => a * b,
        calculateTotal: (products) => {
            return products.reduce((total, item) => {
                return total + (item.product.price * item.quantity);
            }, 0);
        }
    }
}));
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const httpServer = app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));

const io = new Server(httpServer);
app.set('socketio', io);

app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

app.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 10; 
        const result = await productModel.paginate({}, { page, limit, lean: true });

        res.render('home', {
            products: result.docs,
            payload: result 
        });
    } catch (error) {
        res.status(500).send("Error al cargar productos");
    }
});

app.get('/realtimeproducts', (req, res) => {
    res.render('realTimeProducts');
});

app.get('/carts/:cid', async (req, res) => {
    try {
        const cartModel = require('./models/cart.model');
        const cart = await cartModel.findById(req.params.cid).populate('products.product').lean();
        
        if (!cart) {
            return res.status(404).send("Carrito no encontrado");
        }

        res.render('cart', { cart });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error al cargar el carrito");
    }
});

io.on('connection', async (socket) => {
    console.log('Nuevo cliente conectado');
    try {
        const products = await productModel.find().lean();
        socket.emit('updateProducts', products);
    } catch (error) {
        console.log("Error en socket:", error);
    }
});