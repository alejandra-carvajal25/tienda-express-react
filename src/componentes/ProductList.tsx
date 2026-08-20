import type { Producto } from '../types/tienda';

interface Props {
  productos: Producto[];
  seleccionadoId: number | null;
  onSeleccionar: (id: number) => void;
  disabled?: boolean;
}

function ProductList({
  productos,
  seleccionadoId,
  onSeleccionar,
  disabled = false,
}: Props) {
  return (
    <div>
      <h4>Productos</h4>

      {productos.length === 0 ? (
        <p className="text-muted">
          No hay productos para mostrar.
        </p>
      ) : (
        <div className="list-group">
          {productos.map((producto) => (
            <button
              key={producto.id}
              type="button"
              className={`list-group-item list-group-item-action ${
                seleccionadoId === producto.id
                  ? 'active'
                  : ''
              }`}
              disabled={disabled}
              onClick={() =>
                onSeleccionar(producto.id)
              }
            >
              <div className="d-flex justify-content-between">
                <span>{producto.nombre}</span>

                <strong>
                  ${producto.precio.toLocaleString('es-CO')}
                </strong>
              </div>

              <small>
                Stock: {producto.stock}
              </small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;