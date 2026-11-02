function TablaAnimales() {
  return (
    <div className="contenedor-tabla">
      <table className="tabla-animales">
        <thead>
          <tr>
            <th>Identificación</th>
            <th>Raza</th>
            <th>Sexo</th>
            <th>Establecimiento</th>
            <th>Estado</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td><strong>AN-001</strong></td>
            <td>Hereford</td>
            <td>Macho</td>
            <td>Establecimiento Norte</td>
            <td><span className="estado-animal">Activo</span></td>
          </tr>

          <tr>
            <td><strong>AN-002</strong></td>
            <td>Aberdeen Angus</td>
            <td>Hembra</td>
            <td>Establecimiento Sur</td>
            <td><span className="estado-animal">Activo</span></td>
          </tr>

          <tr>
            <td><strong>AN-003</strong></td>
            <td>Hereford</td>
            <td>Hembra</td>
            <td>Establecimiento Norte</td>
            <td><span className="estado-animal">Activo</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default TablaAnimales;