import { useState } from 'react';
import type { ItemCarrito } from '../types/tienda';

type EstadoEnvio = 'listo' | 'enviando' | 'enviado';

interface Props {
  items: ItemCarrito[];
  onCambiarCantidad: (productoId: number, delta: number) => void;
  onQuitar: (productoId: number) => void;
  onVaciar: () => void;
}

function Cart({
  items,
  onCambiarCantidad,
  onQuitar,
  onVaciar,
}: Props) {
  const [estado, setEstado] =
    useState<EstadoEnvio>('listo');

  const total = items.reduce(
    (acum, item) =>
      acum + item.precio * item.cantidad,
    0
  );

  const unidades = items.reduce(
    (acum, item) =>
      acum + item.cantidad,
    0
  );

  const enviar = () => {
    setEstado('enviando');

    setTimeout(() => {
      setEstado('enviado');
    }, 1500);
  };

  const deshabilitado = estado === 'enviando';

  return (
    <div className="p-3 border rounded">
      <h4>Venta actual</h4>

      <p>
        Artículos distintos:{' '}
        <strong>{items.length}</strong>
      </p>

      <p>
        Unidades totales:{' '}
        <strong>{unidades}</strong>
      </p>

      {items.length === 0 ? (
        <p className="text-muted">
          El carrito está vacío.
        </p>
      ) : (
        <ul className="list-group mb-3">
          {items.map((item) => (
            <li
              key={item.productoId}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <strong>{item.nombre}</strong>

                <div className="small text-muted">
                  $
                  {item.precio.toLocaleString(
                    'es-CO'
                  )}{' '}
                  cada uno
                </div>
              </div>

              <div className="d-flex align-items-center">
                <button
                  className="btn btn-sm btn-outline-secondary"
                  disabled={deshabilitado}
                  onClick={() =>
                    onCambiarCantidad(
                      item.productoId,
                      -1
                    )
                  }
                >
                  −
                </button>

                <span className="mx-2">
                  {item.cantidad}
                </span>

                <button
                  className="btn btn-sm btn-outline-secondary"
                  disabled={deshabilitado}
                  onClick={() =>
                    onCambiarCantidad(
                      item.productoId,
                      1
                    )
                  }
                >
                  +
                </button>

                <button
                  className="btn btn-sm btn-outline-danger ms-2"
                  disabled={deshabilitado}
                  onClick={() =>
                    onQuitar(item.productoId)
                  }
                >
                  Quitar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="fw-bold fs-5">
        Total: $
        {total.toLocaleString('es-CO')}
      </p>

      <div className="d-flex gap-2">
        <button
          className="btn btn-warning"
          disabled={
            deshabilitado ||
            items.length === 0
          }
          onClick={onVaciar}
        >
          Vaciar carrito
        </button>

        <button
          className="btn btn-success"
          disabled={
            deshabilitado ||
            items.length === 0
          }
          onClick={enviar}
        >
          Enviar venta
        </button>
      </div>

      <div className="mt-3">
        {estado === 'listo' && (
          <span className="badge bg-secondary">
            Listo para enviar
          </span>
        )}

        {estado === 'enviando' && (
          <span className="badge bg-warning text-dark">
            Enviando...
          </span>
        )}

        {estado === 'enviado' && (
          <span className="badge bg-success">
            Venta enviada
          </span>
        )}
      </div>
    </div>
  );
}

export default Cart;