import { useState } from 'react';
import api from '../services/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');

  const manejarLogin = async (e) => {
    e.preventDefault();
    try {
      const respuesta = await api.post('/auth/login', { email, password });
      localStorage.setItem('usuario', JSON.stringify(respuesta.data.usuario));
      window.location.href = '/dashboard';

      // Por ahora, solo guardamos el nombre en un mensaje de alerta
      setMensaje(`¡Hola de nuevo, ${respuesta.data.usuario.nombre}! Saldo: $${respuesta.data.usuario.balances.usd}`);
      console.log("Datos del usuario:", respuesta.data.usuario);
    } catch (error) {
      setMensaje(error.response?.data?.mensaje || 'Error al iniciar sesión');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto', textAlign: 'center' }}>
      <h2>Iniciar Sesión 🔑</h2>
      <form onSubmit={manejarLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input type="email" placeholder="Correo" onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Contraseña" onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>
          Entrar al Broker
        </button>
      </form>
      {mensaje && <p style={{ marginTop: '15px', fontWeight: 'bold' }}>{mensaje}</p>}
    </div>
  );
};

export default Login;