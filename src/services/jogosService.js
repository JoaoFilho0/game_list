const API = "http://localhost:3000/jogos";

function listar() {
  return fetch(API).then((resposta) => resposta.json());
}

function criar(jogo) {
  return fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(jogo),
  }).then((resposta) => resposta.json());
}

function atualizar(jogo) {
  return fetch(API + "/" + jogo.id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(jogo),
  }).then((resposta) => resposta.json());
}

function excluir(id) {
  return fetch(API + "/" + id, { method: "DELETE" });
}

const jogosService = {
  listar: listar,
  criar: criar,
  atualizar: atualizar,
  excluir: excluir,
};

export default jogosService;
