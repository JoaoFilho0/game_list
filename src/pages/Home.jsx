import { useState, useEffect } from "react";
import GameCard from "../components/GameCard";

function Home({ servico }) {
  const [jogos, setJogos] = useState([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    servico.listar()
      .then((dados) => setJogos(dados))
      .catch(() => setErro("A API não respondeu. O json-server está ligado?"));
  }, [servico]);

  return (
    <div>
      <h1>Minha Game List</h1>

      <h2>Jogos cadastrados</h2>

      {jogos.length === 0 ? (
        erro ? <p className="mensagem-erro">{erro}</p> : <p>Nenhum jogo cadastrado ainda.</p>
      ) : (
        <div className="games-list">
          {jogos.map((jogo) => (
            <GameCard key={jogo.id} jogo={jogo} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;