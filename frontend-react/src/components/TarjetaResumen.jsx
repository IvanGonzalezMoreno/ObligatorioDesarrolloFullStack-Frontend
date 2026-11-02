function StatCard({ icono, titulo, valor, descripcion }) {
  return (
    <article className="tarjeta-resumen">
      <div className="icono-resumen">{icono}</div>
      <p>{titulo}</p>
      <h3>{valor}</h3>
      <span>{descripcion}</span>
    </article>
  );
}

export default StatCard;