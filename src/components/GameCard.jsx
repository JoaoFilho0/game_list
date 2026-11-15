function GameCard({ jogo }) {
  return (
    <div className="game-card">
      <h3>{jogo.nome}</h3>

      <p>Nota: {jogo.nota}</p>

      <p>Plataforma: {jogo.plataforma}</p>

      <p>
        Status: {jogo.finalizado ? "Finalizado" : "Não finalizado"}
      </p>
    </div>
  );
}

export default GameCard;