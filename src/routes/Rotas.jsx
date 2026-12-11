import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Cadastro from "../pages/Cadastro";
import Sobre from "../pages/Sobre";
import NotFound from "../pages/NotFound";
import jogosService from "../services/jogosService";

function Rotas() {
  return (
    <Routes>
      <Route path="/" element={<Home servico={jogosService} />} />
      <Route path="/cadastro" element={<Cadastro servico={jogosService} />} />
      <Route path="/sobre" element={<Sobre />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default Rotas;
