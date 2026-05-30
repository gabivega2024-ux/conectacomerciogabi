function PromotionCard({ titulo, descripcion }) {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5>{titulo}</h5>
        <p>{descripcion}</p>
      </div>
    </div>
  );
}

export default PromotionCard;