import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cadastro from "./pages/Cadastro";
import Sobre from "./pages/Sobre";
import NotFound from "./pages/NotFound";
import "./App.css";
import JogoService from "./services/Jogo";

function App() {
  const [jogos, setJogos] = useState([]);
  const [erro, setErro] = useState("");

  function adicionarJogo(novoJogo) {
    JogoService.salvar(novoJogo, jogos, setJogos)
  }

  useEffect(() => {
    JogoService.listar(setJogos, setErro)
  }, []);

  console.log(jogos)

  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home jogos={jogos} erro={erro} />} />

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
