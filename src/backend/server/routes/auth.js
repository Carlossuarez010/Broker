const express = require('express');
const router = express.Router();
const auth_controller = require('../controllers/auth');

// Ruta para registrar un nuevo usuario (POST http://localhost:3001/api/auth/registro)
router.post('/registro', auth_controller.registrar_usuario);

// Ruta para iniciar sesión (POST http://localhost:3001/api/auth/login)
router.post('/login', auth_controller.login_usuario);

module.exports = router;