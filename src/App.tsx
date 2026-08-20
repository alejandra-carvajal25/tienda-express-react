import { useEffect, useState } from 'react';

import VentasCounter from './componentes/VentasCounter';
import ProductList from './componentes/ProductList';
import ProductForm from './componentes/ProductForm';
import Cart from './componentes/Cart';

import { useProducts } from './hooks/useProducts';
import { useDebounce } from './hooks/useDebounce';
import { useToggle } from './hooks/useToggle';

import type {
  Producto,
  ItemCarrito,
} from './types/tienda';

function App() {
  const [busqueda, setBusqueda] = useState('');

  const busquedaDebounced =
    useDebounce(busqueda, 400);

  const [seleccionadoId, setSeleccionadoId] =
    useState<number | null>(null);

  const [items, setItems] =
    useState<ItemCarrito[]>([]);

  const [mostrarCarrito, alternarCarrito] =
    useToggle(true);

  const {
  productos,
  cargando,
  error,
  actualizarProducto,
  reintentar,
} = useProducts(busquedaDebounced);

  const seleccionado =
    productos.find(
      (producto) =>
        producto.id === seleccionadoId
    ) ?? null;

  const unidades = items.reduce(
    (acum, item) =>
      acum + item.cantidad,
    0
  );

  // R10: sincronizar con el título de la pestaña
  useEffect(() => {
    document.title =
      unidades > 0
        ? `(${unidades}) TiendaExpress`
        : 'TiendaExpress';
  }, [unidades]);

  // R8: actualizar producto

  const guardarProducto = (
  editado: Producto
  ) => {
  actualizarProducto(editado);
};

  // R9: agregar desde el detalle
  const agregarAlCarrito = (
    producto: Producto
  ) => {
    setItems((anteriores) => {
      const existente = anteriores.find(
        (item) =>
          item.productoId === producto.id
      );

      if (existente) {
        return anteriores.map((item) =>
          item.productoId === producto.id
            ? {
                ...item,
                cantidad:
                  item.cantidad + 1,
              }
            : item
        );
      }

      return [
        ...anteriores,
        {
          productoId: producto.id,
          nombre: producto.nombre,
          precio: producto.precio,
          cantidad: 1,
        },
      ];
    });
  };

  // + / -
  const cambiarCantidad = (
    productoId: number,
    delta: number
  ) => {
    setItems((anteriores) =>
      anteriores
        .map((item) =>
          item.productoId === productoId
            ? {
                ...item,
                cantidad:
                  item.cantidad + delta,
              }
            : item
        )
        .filter(
          (item) => item.cantidad > 0
        )
    );
  };

  // Quitar
  const quitar = (
    productoId: number
  ) => {
    setItems((anteriores) =>
      anteriores.filter(
        (item) =>
          item.productoId !== productoId
      )
    );
  };

  // Vaciar
  const vaciar = () => {
    setItems([]);
  };

  return (
    <div className="container py-4">
      <h3 className="mb-3">
        Tablero TiendaExpress
      </h3>

      <VentasCounter />

      <hr />

      <input
        className="form-control mb-3"
        placeholder="Buscar producto..."
        value={busqueda}
        onChange={(e) =>
          setBusqueda(e.target.value)
        }
        disabled={cargando}
      />

      {cargando && (
        <div className="alert alert-info">
          Cargando productos…
        </div>
      )}

      {error && !cargando && (
        <div className="alert alert-danger">
          <p>{error}</p>

          <button
          className="btn btn-danger"
          onClick={reintentar}
        >
          Reintentar
          </button>
        </div>
      )}

      {!cargando && !error && (
        <div className="row g-4">
          <div className="col-md-4">
            <ProductList
              productos={productos}
              seleccionadoId={
                seleccionadoId
              }
              onSeleccionar={
                setSeleccionadoId
              }
            />
          </div>

          <div className="col-md-8">
            {seleccionado ? (
              <>
                <ProductForm
                  productoInicial={
                    seleccionado
                  }
                  onGuardar={
                    guardarProducto
                  }
                />

                <button
                  className="btn btn-success mt-3"
                  onClick={() =>
                    agregarAlCarrito(
                      seleccionado
                    )
                  }
                >
                  Agregar a la venta
                </button>
              </>
            ) : (
              <div className="alert alert-secondary">
                Selecciona un producto para
                ver su detalle.
              </div>
            )}
          </div>
        </div>
      )}

      <hr className="my-4" />

      <button
        className="btn btn-outline-primary mb-3"
        onClick={alternarCarrito}
      >
        {mostrarCarrito
          ? 'Ocultar carrito'
          : 'Mostrar carrito'}
      </button>

      {mostrarCarrito && (
        <Cart
          items={items}
          onCambiarCantidad={
            cambiarCantidad
          }
          onQuitar={quitar}
          onVaciar={vaciar}
        />
      )}
    </div>
  );
}

export default App;