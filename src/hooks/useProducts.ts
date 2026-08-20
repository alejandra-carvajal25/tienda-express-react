import { useCallback, useEffect, useState } from 'react';
import { getProductos } from '../api/tiendaApi';
import type { Producto } from '../types/tienda';

export function useProducts(termino: string) {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    let ignorar = false;

    setCargando(true);
    setError('');

    getProductos(termino)
      .then((datos) => {
        if (ignorar) return;

        setProductos(datos);
      })
      .catch((err: Error) => {
        if (ignorar) return;

        setError(err.message);
        setProductos([]);
      })
      .finally(() => {
        if (ignorar) return;

        setCargando(false);
      });

    return () => {
      ignorar = true;
    };
  }, [termino, intento]);

  const actualizarProducto = useCallback(
    (productoActualizado: Producto) => {
      setProductos((anteriores) =>
        anteriores.map((producto) =>
          producto.id === productoActualizado.id
            ? {
                ...producto,
                ...productoActualizado,
              }
            : producto
        )
      );
    },
    []
  );

  const reintentar = useCallback(() => {
    setIntento((anterior) => anterior + 1);
  }, []);

  return {
    productos,
    cargando,
    error,
    actualizarProducto,
    reintentar,
  };
}