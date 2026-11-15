import { useState } from "react";

function Cadastro({ adicionarJogo, jogos }) {
  const [nomeJogo, setNomeJogo] = useState("");
  const [nota, setNota] = useState("");
  const [plataforma, setPlataforma] = useState("PC");
  const [finalizado, setFinalizado] = useState(false);

  const [erro, setErro] = useState("");

  function adicionar(e) {
    e.preventDefault();

    if (nomeJogo.trim() === "" || nota === "" || Number(nota) <= 0) {
      setErro("Preencha o nome e informe uma nota maior que zero.");
      return;
    }

    const novoJogo = {
      id: Date.now(),
      nome: nomeJogo,
      nota: Number(nota),
      plataforma: plataforma,
      finalizado: finalizado,
    };

    adicionarJogo(novoJogo);

    setNomeJogo("");
    setNota("");
    setPlataforma("PC");
    setFinalizado(false);
    setErro("");
  }

  return (
    <div>
      <h1>Cadastrar jogo</h1>

      <form className="cadastro-form" onSubmit={adicionar}>
        <div>
          <label>Nome do jogo:</label>
          <input
            type="text"
            value={nomeJogo}
            onChange={(e) => setNomeJogo(e.target.value)}
            placeholder="Digite o nome do jogo"
          />
        </div>

        <div>
          <label>Nota pessoal:</label>
          <input
            type="number"
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            placeholder="Ex.: 10"
          />
        </div>

        <div>
          <label>Plataforma:</label>
          <select
            value={plataforma}
            onChange={(e) => setPlataforma(e.target.value)}
          >
            <option value="PC">PC</option>
            <option value="PlayStation">PlayStation</option>
            <option value="Xbox">Xbox</option>
            <option value="Nintendo Switch">Nintendo Switch</option>
            <option value="Mobile">Mobile</option>
          </select>
        </div>

        <div className="checkbox-field">
          <label>
            <input
              type="checkbox"
              checked={finalizado}
              onChange={(e) => setFinalizado(e.target.checked)}
            />
            Já finalizei esse jogo
          </label>
        </div>

        {erro && <p className="mensagem-erro">{erro}</p>}

        <button type="submit">Adicionar jogo</button>
      </form>

      <div className="cadastro-lista">
        <h2>Jogos cadastrados</h2>

        {jogos.length === 0 ? (
          <p>Nenhum jogo cadastrado.</p>
        ) : (
          <ul>
            {jogos.map((jogo) => (
              <li key={jogo.id}>
                {jogo.nome} - Nota: {jogo.nota} -{" "}
                {jogo.finalizado ? "Já joguei" : "Ainda não joguei"}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Cadastro;
