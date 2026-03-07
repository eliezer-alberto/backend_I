const express = require('express');
const { engine } = require('express-handlebars');
const { Server } = require('socket.io');
const path = require('path');
const productsRouter = require('./routes/products.router');
const cartsRouter = require('./routes/carts.router');
const ProductManager = require('./managers/ProductManager');

const app = express();
const PORT = 8080;
const pManager = new ProductManager('./src/data/products.json');

app.use(express.static(path.join(__dirname, 'public')));
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const httpServer = app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
const io = new Server(httpServer);

app.use((req, res, next) => {
    req.io = io;
    next();
});

app.get('/', async (req, res) => {
    const products = await pManager.getProducts();
    res.render('home', { products });
});

app.get('/realtimeproducts', (req, res) => {
    res.render('realTimeProducts');
});

app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter); 

io.on('connection', async (socket) => {
    console.log('Nuevo cliente conectado');

    const products = await pManager.getProducts();
    socket.emit('updateProducts', products);

    socket.on('newProduct', async (prod) => {
        await pManager.addProduct(prod);
        const updatedList = await pManager.getProducts();
        io.emit('updateProducts', updatedList);
    });

    socket.on('deleteProduct', async (id) => {
        await pManager.deleteProduct(parseInt(id));
        const updatedList = await pManager.getProducts();
        io.emit('updateProducts', updatedList);
    });
});