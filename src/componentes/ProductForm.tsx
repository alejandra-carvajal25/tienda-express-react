import { useState } from 'react';
import type { Producto } from '../types/tienda';

interface Props {
  productoInicial: Producto;
  onGuardar: (producto: Producto) => void;
}

function ProductForm({ productoInicial, onGuardar }: Props) {
  const [producto, setProducto] = useState<Producto>(productoInicial);

  // R8: valor derivado, no un estado nuevo
  const hayCambios =
    JSON.stringify(producto) !== JSON.stringify(productoInicial);

  // R4 y R5: manejador genérico para campos de primer nivel
  const manejarCambio = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    const esNumero = name === 'precio' || name === 'stock';

    setProducto({
      ...producto,
      [name]: esNumero ? Number(value) : value,
    });
  };

  // R3: actualización de propiedades anidadas
  const manejarCambioProveedor = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setProducto({
      ...producto,
      proveedor: {
        ...producto.proveedor,
        [name === 'nombreProveedor' ? 'nombre' : 'contacto']: 
          name === 'nombreProveedor'
            ? value
            : {
                ...producto.proveedor.contacto,
                [name]: value,
              },
      },
    });
  };

  // R6: regresar al producto original
  const descartar = () => {
    setProducto(productoInicial);
  };

  return (
    <div className="p-3 border rounded">
      <h4 className="mb-3">Editar producto</h4>

      {/* R1 - Nombre */}
      <div className="mb-3">
        <label className="form-label">
          Nombre
        </label>

        <input
          className="form-control"
          name="nombre"
          value={producto.nombre}
          onChange={manejarCambio}
        />
      </div>

      {/* R1 y R5 - Precio */}
      <div className="mb-3">
        <label className="form-label">
          Precio
        </label>

        <input
          className="form-control"
          type="number"
          name="precio"
          value={producto.precio}
          onChange={manejarCambio}
        />
      </div>

      {/* R1 y R5 - Stock */}
      <div className="mb-3">
        <label className="form-label">
          Stock
        </label>

        <input
          className="form-control"
          type="number"
          name="stock"
          value={producto.stock}
          onChange={manejarCambio}
        />
      </div>

      {/* R2 - Categoría */}
      <div className="mb-3">
        <label className="form-label">
          Categoría
        </label>

        <select
          className="form-select"
          name="categoria"
          value={producto.categoria}
          onChange={manejarCambio}
        >
          <option value="abarrotes">Abarrotes</option>
          <option value="aseo">Aseo</option>
          <option value="bebidas">Bebidas</option>
        </select>
      </div>

      <hr />

      <h5>Proveedor</h5>

      {/* R3 - Nombre del proveedor */}
      <div className="mb-3">
        <label className="form-label">
          Nombre del proveedor
        </label>

        <input
          className="form-control"
          name="nombreProveedor"
          value={producto.proveedor.nombre}
          onChange={manejarCambioProveedor}
        />
      </div>

      {/* R3 - Teléfono */}
      <div className="mb-3">
        <label className="form-label">
          Teléfono
        </label>

        <input
          className="form-control"
          name="telefono"
          value={producto.proveedor.contacto.telefono}
          onChange={manejarCambioProveedor}
        />
      </div>

      {/* R3 - Ciudad */}
      <div className="mb-3">
        <label className="form-label">
          Ciudad
        </label>

        <input
          className="form-control"
          name="ciudad"
          value={producto.proveedor.contacto.ciudad}
          onChange={manejarCambioProveedor}
        />
      </div>

      {/* R6 y R8 */}
      <div className="d-flex gap-2 mt-3">
        <button
          className="btn btn-primary"
          disabled={!hayCambios}
          onClick={() => onGuardar(producto)}
        >
          Guardar
        </button>

        <button
          className="btn btn-outline-secondary"
          disabled={!hayCambios}
          onClick={descartar}
        >
          Descartar cambios
        </button>
      </div>

      {/* R7 - JSON en vivo */}
      <pre className="bg-light p-3 mt-4 small">
        {JSON.stringify(producto, null, 2)}
      </pre>
    </div>
  );
}

export default ProductForm;