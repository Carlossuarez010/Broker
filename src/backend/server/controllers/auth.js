//aqui se define que se hace con cada dato que llega//
const user = require('../models/user');

// 1. FUNCIÓN PARA REGISTRAR USUARIO
exports.registrar_usuario = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;

        // Validar que no falten datos
        if (!nombre || !email || !password) {
            return res.status(400).json({ mensaje: "Todos los campos son obligatorios" });
        }

        // Revisar si el email ya existe
        const usuario_existe = await user.findOne({ email });
        if (usuario_existe) {
            return res.status(400).json({ mensaje: "El correo ya está registrado" });
        }

        // Crear el nuevo usuario
        // Nota: Los balances (10,000 USD) se cargan por defecto desde el modelo
        const nuevo_usuario = new user({
            nombre,
            email,
            password 
        });

        await nuevo_usuario.save();

        res.status(201).json({
            mensaje: "¡Usuario creado con éxito!",
            usuario: {
                id: nuevo_usuario._id,
                nombre: nuevo_usuario.nombre,
                balances: nuevo_usuario.balances
            }
        });

    } catch (error) {
        console.error("Error en registro:", error);
        res.status(500).json({ mensaje: "Error interno del servidor" });
    }
};

// 2. FUNCIÓN PARA INICIAR SESIÓN (LOGIN)
exports.login_usuario = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Buscar al usuario por email
        const usuario_encontrado = await user.findOne({ email });
        
        if (!usuario_encontrado) {
            return res.status(404).json({ mensaje: "El usuario no existe" });
        }

        // Verificar contraseña (comparación directa por ahora)
        if (usuario_encontrado.password !== password) {
            return res.status(401).json({ mensaje: "Contraseña incorrecta" });
        }

        // Si todo es correcto, enviamos los datos y el saldo
        res.status(200).json({
            mensaje: "¡Bienvenido al Broker!",
            usuario: {
                id: usuario_encontrado._id,
                nombre: usuario_encontrado.nombre,
                email: usuario_encontrado.email,
                balances: usuario_encontrado.balances
            }
        });

    } catch (error) {
        console.error("Error en login:", error);
        res.status(500).json({ mensaje: "Error interno del servidor" });
    }
};