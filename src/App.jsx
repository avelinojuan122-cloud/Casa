import './App.css';
import Header from './components/Header';
import Tarjeta from './components/Tarjeta';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-layout">
      <Header />
      
      {/* Contenedor que agrupa las tarjetas */}
      <main className="contenedor-tarjetas">
        <Tarjeta />
        <Tarjeta />
        <Tarjeta />
        <Tarjeta />
        <Tarjeta />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;