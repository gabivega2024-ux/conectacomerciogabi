function DashboardCard({ titulo, valor }) {
  return (
    <div className="card text-center shadow-sm">
      <div className="card-body">
        <h2>{valor}</h2>
        <p>{titulo}</p>
      </div>
    </div>
  );
}

export default DashboardCard;