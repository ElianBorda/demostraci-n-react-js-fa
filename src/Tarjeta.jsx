function Tarjeta({ titulo, imagen, precio }) {
  return (
    <div className="tarjeta">
      <p>{titulo}</p>
      <img src={imagen} alt="" />
      <p>{precio}</p>
    </div>
  );
}

export default Tarjeta;
