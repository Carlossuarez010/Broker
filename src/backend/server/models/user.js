//aca se le dice a la base de datos que datos guardar del usuario//
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // Aquí está lo importante: el dinero ficticio
    balances: {
        usd: { type: Number, default: 10000 }, // Empieza con 10k de regalo
        btc: { type: Number, default: 0 },
        eth: { type: Number, default: 0 }
    },
    fechaRegistro: { type: Date, default: Date.now }
});

module.exports = mongoose.model('user', userSchema);