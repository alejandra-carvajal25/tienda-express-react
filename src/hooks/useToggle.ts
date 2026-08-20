import { useState } from 'react';

export function useToggle(
  inicial = false
): [boolean, () => void] {
  const [valor, setValor] = useState(inicial);

  const alternar = () => {
    setValor((actual) => !actual);
  };

  return [valor, alternar];
}