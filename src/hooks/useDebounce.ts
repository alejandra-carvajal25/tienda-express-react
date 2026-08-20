import { useEffect, useState } from 'react';

export function useDebounce<T>(
  valor: T,
  demora = 400
): T {
  const [valorDebounced, setValorDebounced] =
    useState(valor);

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setValorDebounced(valor);
    }, demora);

    return () => {
      clearTimeout(temporizador);
    };
  }, [valor, demora]);

  return valorDebounced;
}