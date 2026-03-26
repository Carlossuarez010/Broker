//carpeta donde se inicia el servidor//
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const auth_routes = require('./routes/auth');
const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// conexion a mongodb
const mongo_uri = 'mongodb+srv://suarezcarlosandres68_db_user:carlos1234@cluster0.1nusnt0.mongodb.net/broker_db?retryWrites=true&w=majority';

mongoose.connect(mongo_uri)
    .then(() => console.log('✅ conectado a mongodb'))
 
    .catch((err) => console.error('❌ error de conexion:', err));

    //le decimos que estas rutas si existen//
    app.use('/api/auth', auth_routes);

// ruta de prueba
app.get('/', (req, res) => {
    res.send('el servidor del proyecto broker esta vivo 🚀');
});

// encender
const port = process.env.PORT || 3001;
app.listen(port, () => {
    console.log(`📡 servidor en http://localhost:${port}`);
});