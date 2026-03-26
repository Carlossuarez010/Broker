import { useEffect, useState } from 'react';
import MiniChart from '../components/MiniChart';

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('usuario');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  if (!user) return <div style={{color: 'white', textAlign: 'center', marginTop: '50px'}}>Cargando...</div>;

  return (
    <div style={{ padding: '30px', backgroundColor: '#0f172a', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif' }}>
      
      {/* HEADER */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155', paddingBottom: '20px', marginBottom: '30px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Broker Pro 🚀</h1>
          <p style={{ margin: 0, color: '#94a3b8' }}>Bienvenido, {user.nombre}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>SALDO DISPONIBLE</span>
          <h2 style={{ margin: 0, color: '#22c55e' }}>${user.balances?.usd?.toLocaleString()} USD</h2>
        </div>
      </header>

      {/* GRID DE MERCADOS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        
        {/* EURO / DOLAR */}
        <div style={cardStyle}>
          <MiniChart symbol="FX:EURUSD" />
          <button style={btnStyle} onClick={() => alert("Compra de EUR iniciada")}>Invertir en EUR/USD</button>
        </div>

        {/* ORO */}
        <div style={cardStyle}>
          <MiniChart symbol="TVC:GOLD" />
          <button style={btnStyle} onClick={() => alert("Compra de ORO iniciada")}>Invertir en Oro</button>
        </div>

        {/* BITCOIN */}
        <div style={cardStyle}>
          <MiniChart symbol="BINANCE:BTCUSDT" />
          <button style={btnStyle} onClick={() => alert("Compra de BTC iniciada")}>Invertir en Bitcoin</button>
        </div>

      </div>

      <footer style={{ marginTop: '50px', textAlign: 'center' }}>
        <button 
          onClick={() => { localStorage.clear(); window.location.href='/login'; }}
          style={{ background: 'none', border: '1px solid #ef4444', color: '#ef4444', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}
        >
          Cerrar Sesión Segura
        </button>
      </footer>
    </div>
  );
};

// ESTILOS LIMPIOS
const cardStyle = {
  background: '#1e293b',
  padding: '20px',
  borderRadius: '16px',
  border: '1px solid #334155',
  transition: 'transform 0.2s',
};

const btnStyle = {
  width: '100%',
  padding: '12px',
  marginTop: '15px',
  backgroundColor: '#22c55e',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '1rem'
};

export default Dashboard;