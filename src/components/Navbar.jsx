import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Início</Link>
      <Link to="/cadastro">Cadastro</Link>
      <Link to="/sobre">Sobre</Link>
    </nav>
  );
}

export default Navbar;