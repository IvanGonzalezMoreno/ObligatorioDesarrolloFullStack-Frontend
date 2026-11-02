function Marca({ clase = "" }) {
  return (
    <div className={`marca ${clase}`}>
      <div className="logo">CG</div>
      <h1>CampoGestión</h1>
    </div>
  );
}

export default Marca;