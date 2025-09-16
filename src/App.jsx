import './general.css';
import Navbar from './Navbar.jsx';
import Tarjeta from './Tarjeta';

function App() {
  return (
    <div>
      <Navbar />
      <div className="contenedorDeTarjetas">
        <Tarjeta
          titulo={'Sj. Funda De Piel Tipo Cartera Para Asus Rog Phone 9 Pro 8'}
          imagen={
            'https://http2.mlstatic.com/D_NQ_NP_698603-MLA92094259246_092025-O.webp'
          }
          precio={'$18.998,53'}
        />

        <Tarjeta
          titulo={
            'Auriculares Pro 2da Gen Entrada compatible con iPhone Color Blanco'
          }
          imagen={
            'https://http2.mlstatic.com/D_NQ_NP_928249-MLA90547087756_082025-O.webp'
          }
          precio={'$38.950'}
        />
      </div>
    </div>
  );
}

export default App;
