import { useState } from 'react';
import api from '../services/api'; // El puente que creamos antes

const Registro = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');

  const manejarRegistro = async (e) => {
    e.preventDefault();
    try {
      const respuesta = await api.post('/auth/registro', { nombre, email, password });
      setMensaje(respuesta.data.mensaje);
    } catch (error) {
      setMensaje(error.response?.data?.mensaje || 'Error al registrar');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto', textAlign: 'center' }}>
      <h2>Crear Cuenta en el Broker 📈</h2>
      <p>Te regalamos $10,000 USD para empezar</p>
      
      <form onSubmit={manejarRegistro} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input type="text" placeholder="Tu Nombre" onChange={(e) => setNombre(e.target.value)} required />
        <input type="email" placeholder="Correo electrónico" onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Contraseña" onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer' }}>
          Registrarme
        </button>
      </form>

      {mensaje && <p style={{ marginTop: '15px', color: 'blue' }}>{mensaje}</p>}
    </div>
  );
};

export default Registro;