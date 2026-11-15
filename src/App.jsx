import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cadastro from "./pages/Cadastro";
import Sobre from "./pages/Sobre";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {
  const [jogos, setJogos] = useState([]);

  function adicionarJogo(novoJogo) {
    setJogos([...jogos, novoJogo]);
  }

  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home jogos={jogos} />} />

          <Route
            path="/cadastro"
            element={<Cadastro adicionarJogo={adicionarJogo} jogos={jogos} />}
          />

          <Route path="/sobre" element={<Sobre />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
