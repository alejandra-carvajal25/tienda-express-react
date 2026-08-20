# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

# Bloque 3 — El carrito de la venta

## 1. En R2, ¿por qué no se puede escribir existente.cantidad = existente.cantidad + 1 aunque funcione al hacer clic dos veces?

No se debe modificar directamente existente.cantidad porque existente es un objeto que pertenece al estado actual del carrito.

Hacer:

existente.cantidad = existente.cantidad + 1;

muta directamente el objeto del estado. Esto rompe la regla de inmutabilidad y puede provocar que React no detecte correctamente el cambio porque se mantiene la misma referencia del objeto.

La solución es crear un nuevo objeto mediante spread:

{
  ...item,
  cantidad: item.cantidad + 1
}

y devolver un nuevo arreglo mediante map.

De esta manera tanto el arreglo como el objeto modificado tienen nuevas referencias.

---

## 2. Explique con el Principio 3 qué pasaría si el total fuera un useState y alguien agregara una funcionalidad nueva de descuentos.

Si total fuera un useState, existiría un estado redundante porque el total puede calcularse directamente a partir de items.

Al agregar una nueva funcionalidad como descuentos habría que recordar actualizar el estado total en todas las funciones que modifican el carrito.

Si una de esas funciones olvidara actualizar total, el valor mostrado podría quedar desincronizado respecto a los productos del carrito.

Por eso el Principio 3 indica que un valor que puede calcularse a partir de otro estado debe ser un valor derivado.

En este caso:

const total = items.reduce(
  (acum, item) => acum + item.precio * item.cantidad,
  0
);

Así el total siempre se recalcula correctamente.

---

# Bloque 3 — El carrito de la venta

## 1. En R2, ¿por qué no se puede escribir existente.cantidad = existente.cantidad + 1 aunque funcione al hacer clic dos veces?

No se debe modificar directamente existente.cantidad porque existente es un objeto que pertenece al estado actual del carrito.

Hacer:

existente.cantidad = existente.cantidad + 1;

muta directamente el objeto del estado. Esto rompe la regla de inmutabilidad y puede provocar que React no detecte correctamente el cambio porque se mantiene la misma referencia del objeto.

La solución es crear un nuevo objeto mediante spread:

{
  ...item,
  cantidad: item.cantidad + 1
}

y devolver un nuevo arreglo mediante map.

De esta manera tanto el arreglo como el objeto modificado tienen nuevas referencias.

---

## 2. Explique con el Principio 3 qué pasaría si el total fuera un useState y alguien agregara una funcionalidad nueva de descuentos.

Si total fuera un useState, existiría un estado redundante porque el total puede calcularse directamente a partir de items.

Al agregar una nueva funcionalidad como descuentos habría que recordar actualizar el estado total en todas las funciones que modifican el carrito.

Si una de esas funciones olvidara actualizar total, el valor mostrado podría quedar desincronizado respecto a los productos del carrito.

Por eso el Principio 3 indica que un valor que puede calcularse a partir de otro estado debe ser un valor derivado.

En este caso:

const total = items.reduce(
  (acum, item) => acum + item.precio * item.cantidad,
  0
);

Así el total siempre se recalcula correctamente.

---

## 3. R9 usa un tipo de unión en lugar de dos booleanos. Enumere las cuatro combinaciones que permitirían dos booleanos y diga cuáles son imposibles en el mundo real.

Si se utilizaran dos booleanos, por ejemplo:

estaEnviando
estaEnviado

existirían cuatro combinaciones:

1. false / false
2. true / false
3. false / true
4. true / true

Las combinaciones podrían interpretarse como:

1. false / false → listo.
2. true / false → enviando.
3. false / true → enviado.
4. true / true → enviando y enviado al mismo tiempo.

La cuarta combinación es imposible en el mundo real, porque una venta no puede estar enviándose y haber sido enviada simultáneamente.

El tipo de unión:

type EstadoEnvio = 'listo' | 'enviando' | 'enviado';

representa directamente los estados válidos y evita estados contradictorios.

---

## 4. Si el carrito tuviera un campo items[i].promocion.descuento.porcentaje, ¿aplicaría el Principio 5? Escriba cómo quedaría la estructura.

Sí. Aplicaría el Principio 5 porque existiría un estado profundamente anidado.

En lugar de tener:

items[i].promocion.descuento.porcentaje

se podría aplanar la estructura para evitar tantos niveles.

Por ejemplo:

{
  productoId: 1,
  nombre: 'Café',
  precio: 12000,
  cantidad: 2,
  descuentoPorcentaje: 10
}

De esta manera el dato queda directamente dentro del item y las actualizaciones necesitan menos niveles de spread.

El Principio 5 indica que cuando el estado se vuelve profundamente anidado, la solución no es agregar spreads cada vez más largos, sino considerar aplanar la estructura.

---

## 5. Cambie temporalmente la llave a key={i}, agregue tres productos y elimine el primero. Describa qué observa y explíquelo.

Al utilizar key={i}, React identifica cada elemento por su posición dentro del arreglo y no por la identidad real del producto.

Si existen tres productos:

Producto A
Producto B
Producto C

y se elimina el primero, las posiciones cambian:

Producto B → índice 0
Producto C → índice 1

React puede interpretar que el elemento que estaba en la posición 0 sigue siendo el mismo componente, aunque ahora representa otro producto.

Esto puede provocar comportamientos inesperados cuando los elementos tienen estado interno o elementos interactivos.

La solución es utilizar una llave estable que identifique realmente al producto:

items.map((item, i) => (
key={item.productoId}

De esta manera React puede identificar correctamente cada elemento aunque cambie su posición en el arreglo.

# Bloque 4 — El tablero completo

## 1. ¿Qué pasaría si se quitara el return de limpieza de useProducts?

Si se quitara la función de limpieza del useEffect, una petición anterior podría terminar después de una petición más reciente y actualizar el estado con datos que ya no corresponden a la búsqueda actual.

Además, si el componente se desmontara mientras la petición todavía estuviera pendiente, podría intentarse actualizar el estado después de que el componente ya no estuviera activo.

Por eso la limpieza permite marcar la petición anterior como ignorada y evitar actualizaciones incorrectas del estado.

---

## 2. ¿Qué comportamiento aparece si se quita temporalmente la limpieza y se escribe rápido “ca” y luego “café”?

Al quitar temporalmente la limpieza y realizar búsquedas rápidas, las peticiones pueden terminar en un orden diferente al orden en que fueron realizadas.

Por ejemplo, la búsqueda de “café” puede realizarse después de “ca”, pero una respuesta anterior podría llegar posteriormente y reemplazar los productos actuales.

Esto puede provocar que la lista muestre resultados que corresponden a una búsqueda anterior.

La limpieza permite ignorar las respuestas de efectos anteriores que ya no son válidas.

---

## 3. ¿Dónde guardarías la edición de un producto: dentro de useProducts, en App o en un contexto global? Justifica.

En este proyecto la edición se guarda dentro de useProducts porque este hook ya es responsable de obtener y administrar la lista de productos.

De esta manera no es necesario duplicar la lista de productos en App.

La función actualizarProducto utiliza map y spread para crear una nueva lista y un nuevo objeto para el producto modificado.

Esto mantiene la inmutabilidad y evita tener dos estados diferentes que representen la misma información.

Un contexto global sería innecesario para este proyecto porque el estado de productos solamente necesita ser compartido entre los componentes que forman el tablero.

---

## 4. ¿Por qué useDebounce debe limpiar el temporizador anterior?

useDebounce debe limpiar el temporizador anterior para evitar que cada tecla genere una actualización pendiente.

Si el usuario escribe rápidamente varias letras, se crean varios temporizadores.

La limpieza cancela el temporizador anterior y permite que solamente el último valor escrito después del tiempo establecido produzca la actualización.

Esto reduce las llamadas innecesarias y evita búsquedas intermedias que ya no representan lo que el usuario quiere buscar.

---

## 5. ¿Qué diferencia hay entre un hook personalizado como useProducts y un componente visual?

Un hook personalizado contiene lógica reutilizable relacionada con el estado, los efectos o el comportamiento de una aplicación.

Por ejemplo, useProducts se encarga de cargar productos, controlar el estado de carga, controlar errores y actualizar productos.

En cambio, un componente visual se encarga principalmente de representar una interfaz y recibir o enviar datos mediante props.

Por ejemplo, ProductList muestra los productos y permite seleccionar uno, pero no es responsable de administrar toda la lógica de carga de productos.

---

## 6. ¿Qué ocurre si se llama useProducts dentro de un if? ¿Por qué React lo prohíbe?

Si se llama useProducts dentro de un if, el hook podría ejecutarse solamente en algunos renderizados y no en otros.

Esto cambiaría el orden en que React ejecuta los hooks entre diferentes renderizados.

React necesita que los hooks se ejecuten siempre en el mismo orden para poder asociar correctamente cada estado y efecto con su componente.

Por eso los hooks deben llamarse siempre en el nivel superior del componente o de otro hook personalizado y no dentro de condiciones, ciclos o funciones anidadas.