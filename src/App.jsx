import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './Components/Header/Header.jsx';
import Home from './Pages/Home';
import { Footer } from './Components/Footer/Footer.jsx';
import Complex from './Pages/Complex.jsx';
import Recomendations from './Pages/Recomendations.jsx';
import { FloatingWhatsApp } from './Components/FloatingWhatsApp/FloatingWhatsApp.jsx';
import RoomDetail from './Pages/RoomDetail.jsx';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <div className="pt-20 main-container"> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/complejo" element={<Complex />}/>
          <Route path="/recomendaciones" element={<Recomendations />} />
          <Route path="/habitacion/:id" element={<RoomDetail />} />
        </Routes>
      </div>
      <Footer />
      <FloatingWhatsApp />
    </BrowserRouter>
  );
}
// Comentario
export default App;