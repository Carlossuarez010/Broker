import axios from 'axios';

// REEMPLAZA ESTO CON TU CLAVE REAL DE TWELVE DATA
const API_KEY = 'bbfe5d1397794edb92bea967f2d0dc82'; 

export const getTradicionalPrices = async () => {
    try {
        // Pedimos EUR/USD (Forex), XAU/USD (Oro) y el SPX (S&P 500)
        const symbols = 'EUR/USD,XAU/USD,SPX';
        const url = `https://api.twelvedata.com/price?symbol=${symbols}&apikey=${API_KEY}`;
        
        const response = await axios.get(url);

        // Twelve Data a veces devuelve un error dentro del JSON si la API Key está mal
        if (response.data.status === 'error') {
            console.error("Error de API:", response.data.message);
            return null;
        }

        return response.data;
    } catch (error) {
        console.error("Error de red con Twelve Data:", error);
        return null;
    }
};