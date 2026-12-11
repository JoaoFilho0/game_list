import { useState, useEffect } from "react";

function Cadastro({ servico }) {
  const [jogos, setJogos] = useState([]);
  const [erro, setErro] = useState("");
  const [nomeJogo, setNomeJogo] = useState("");
  const [nota, setNota] = useState("");
  const [plataforma, setPlataforma] = useState("PC");
  const [finalizado, setFinalizado] = useState(false);
  const [erroForm, setErroForm] = useState("");

  useEffect(() => {
    servico.listar()
      .then((dados) => setJogos(dados))
      .catch(() => setErro("A API não respondeu. O json-server está ligado?"));
  }, [servico]);

  function adicionar(e) {
    e.preventDefault();

    if (nomeJogo.trim() === "" || nota === "" || Number(nota) <= 0) {
      setErroForm("Preencha o nome e informe uma nota maior que zero.");
      return;
    }

    const novoJogo = {
      id: Date.now(),
      nome: nomeJogo,
      nota: Number(nota),
      plataforma: plataforma,
      finalizado: finalizado,
    };

    servico.criar(novoJogo)
      .then((salvo) => setJogos([...jogos, salvo]))
      .catch(() => setErro("A API não respondeu. O json-server está ligado?"));

    setNomeJogo("");
    setNota("");
    setPlataforma("PC");
    setFinalizado(false);
    setErroForm("");
  }

  function excluirJogo(id) {
    servico.excluir(id)
      .then(() => setJogos(jogos.filter((item) => item.id !== id)))
      .catch(() => setErro("A API não respondeu. O json-server está ligado?"));
  }

  function marcarComoFinalizado(jogoSelecionado) {
    const alterado = { ...jogoSelecionado, finalizado: !jogoSelecionado.finalizado };

    servico.atualizar(alterado)
      .then((salvo) => setJogos(jogos.map((item) => (item.id === salvo.id ? salvo : item))))
      .catch(() => setErro("A API não respondeu. O json-server está ligado?"));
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

        {erroForm && <p className="mensagem-erro">{erroForm}</p>}

        <button type="submit">Adicionar jogo</button>
      </form>

      <div className="cadastro-lista">
        <h2>Jogos cadastrados</h2>
        {erro && <p className="mensagem-erro">{erro}</p>}
        
        {jogos.length === 0 ? (
          !erro && <p>Nenhum jogo cadastrado.</p>
        ) : (
          <ul>
            {jogos.map((jogo) => (
              <li key={jogo.id}>
                <div>
                  <p>
                    {jogo.nome} - Nota: {jogo.nota} -{" "}
                    {jogo.finalizado ? "Já joguei" : "Ainda não joguei"}
                  </p>
                </div>

                <div className="acoes">
                  <button onClick={() => marcarComoFinalizado(jogo)}>
                    {jogo.finalizado ? "Desmarcar" : "Já Zerei"}
                  </button>
                  <button className="excluir" onClick={() => excluirJogo(jogo.id)}>Excluir</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Cadastro;
