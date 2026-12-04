class JogoService {
    static api = "http://localhost:3000/jogos";

    static salvar(novoJogo, jogos, setJogos) {
        fetch(this.api, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novoJogo),
        })
            .then((resposta) => resposta.json())
            .then((salvo) => setJogos([...jogos, salvo]));
    }

    static listar(setJogos, setErro) {
        fetch(this.api)
            .then((resposta) => resposta.json())
            .then((dados) => setJogos(dados))
            .catch(() => setErro("A API não respondeu. O json-server está ligado?"));
    }

    static excluir(id, setJogos, jogos, setErro) {
        fetch(this.api + "/" + id, { method: "DELETE" })
            .then(() => setJogos(jogos.filter((item) => item.id !== id)))
            .catch(() => setErro("A API não respondeu. O json-server está ligado?"));
    }

    static atualizarStatus(jogoSelecionado, setJogos, jogos, setErro) {
        fetch(this.api + "/" + jogoSelecionado.id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(jogoSelecionado),
        })
            .then((resposta) => resposta.json())
            .then((salvo) => {
                setJogos(jogos.map((item) => (item.id === salvo.id ? salvo : item)));
            })
            .catch(() => setErro("A API não respondeu. O json-server está ligado?"));
    }
}

export default JogoService;
