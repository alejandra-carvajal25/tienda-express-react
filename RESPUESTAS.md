Alejandra Carvajal — Ficha: 3410385

## Bloque 1 — El estado por dentro

### 1.1 ¿Por qué una variable común no funciona en React?

Una variable común falla por dos razones:

1. React no se entera de que la variable cambió, por lo tanto no vuelve a renderizar el componente.
2. En el siguiente render la función del componente se ejecuta nuevamente y la variable vuelve a crearse desde cero.

El estado de React resuelve ambos problemas porque informa a React cuando cambia y conserva el valor entre los renderizados.

### 1.2 ¿Por qué el botón Combo +3 debe utilizar la función actualizadora?

El estado es una instantánea del render actual. Si se utiliza varias veces `setVentas(ventas + 1)`, las tres instrucciones utilizan el mismo valor de `ventas`.

En cambio, utilizando:

setVentas((anterior) => anterior + 1);

cada actualización recibe el valor pendiente anterior y React puede aplicar las actualizaciones una después de otra.

Por eso Combo +3 produce correctamente:

0 → 1 → 2 → 3

## 1.4 Actualización por lote (batching)

Aunque `Combo +3` realiza tres llamadas a `setVentas` y además actualiza el estado `ultimoCombo`, React agrupa las actualizaciones realizadas dentro del mismo evento y realiza un solo renderizado adicional.

Esto se conoce como batching.

El resultado final de `Combo +3` es aumentar las ventas en 3:

0 → 1 → 2 → 3

El batching evita renderizados innecesarios y mejora el rendimiento de la aplicación.

### 1. Si en registrarCombo escribo setVentas(ventas + 3) una sola vez, ¿funciona?

Sí, en este caso funciona porque solo necesitamos aumentar el valor actual de ventas en 3 y estamos realizando una única actualización de estado.

Por ejemplo, si ventas vale 2:

setVentas(ventas + 3);

dejaría el estado en 5.

Dejaría de ser la opción adecuada si necesitáramos realizar varias actualizaciones consecutivas basadas en el estado anterior, porque varias llamadas como setVentas(ventas + 1) utilizarían la misma instantánea del estado. En ese caso debemos utilizar la función actualizadora:

setVentas((v) => v + 1);

### 2. Cerrar caja cambia dos estados. ¿Cuántos renderizados provoca?

Cerrar caja cambia dos estados:

setVentas(0);
setCajaAbierta(false);

Aunque se realizan dos actualizaciones de estado, React las agrupa mediante batching porque ocurren dentro del mismo evento. Por lo tanto, provocan un solo render adicional como resultado de la acción.

En la consola se observaron varios mensajes debido al comportamiento de desarrollo con StrictMode y a los renderizados anteriores. Por eso no se deben contar todos los mensajes de la consola como renderizados provocados únicamente por Cerrar caja.

### 3. ¿Por qué Anular última usa Math.max(0, v - 1)?

Se utiliza Math.max(0, v - 1) para evitar que el número de ventas sea negativo.

Si existen ventas, se resta una unidad. Si las ventas ya están en 0, Math.max devuelve 0 en lugar de permitir que el valor sea -1.

De esta manera se garantiza que el contador de ventas siempre sea mayor o igual a cero.

### 4. ¿Qué ocurre si cierro la caja y luego intento registrar una venta?

Al cerrar la caja, el estado `cajaAbierta` cambia a `false` y las ventas se reinician a 0.

Los botones de registrar venta, Combo (+3) y Anular última quedan deshabilitados porque utilizan:

disabled={!cajaAbierta}

Por lo tanto, después de cerrar la caja no es posible registrar nuevas ventas hasta utilizar el botón Reabrir caja.

Al reabrir la caja, `cajaAbierta` vuelve a `true` y los botones vuelven a estar habilitados.

### 5. ¿Qué problema habría si eliminamos el estado cajaAbierta?

Si eliminamos el estado cajaAbierta, perderíamos la información que permite saber si la caja está abierta o cerrada.

También sería más difícil controlar el comportamiento de los botones, porque no tendríamos una condición para deshabilitar las acciones de registrar ventas cuando la caja está cerrada.

El estado cajaAbierta permite representar dos situaciones diferentes de la aplicación:

- Caja abierta: se pueden registrar ventas.
- Caja cerrada: no se pueden registrar ventas.

Por eso este estado es necesario para controlar el comportamiento de la interfaz.

# Bloque 2 — Editor de producto

## 1. Después de ejecutar romperTodo, el precio no cambió en pantalla. Pero al escribir una letra en Nombre apareció el 99999. ¿Por qué?

La función romperTodo modifica directamente la propiedad precio del mismo objeto:

producto.precio = 99999;

Después se ejecuta:

setProducto(producto);

El problema es que se está pasando a React la misma referencia del objeto. El objeto fue mutado, pero su identidad no cambió. React compara las referencias y puede considerar que el estado sigue siendo el mismo, por lo que no realiza un nuevo render inmediatamente.

Cuando posteriormente se escribe una letra en el campo Nombre, se realiza una actualización que sí genera un nuevo objeto mediante el spread. En ese nuevo render React vuelve a mostrar el objeto que ya había sido mutado y por eso aparece el precio 99999.

La solución correcta es nunca modificar directamente el objeto del estado y crear un nuevo objeto mediante spread.

---

## 2. ¿Cuántos objetos nuevos se crean al cambiar la ciudad del proveedor? Enumérelos.

Al cambiar proveedor.contacto.ciudad se crean tres objetos nuevos:

1. Un nuevo objeto contacto.
2. Un nuevo objeto proveedor.
3. Un nuevo objeto producto.

El resto de las propiedades que no cambian pueden continuar compartiendo sus referencias.

La actualización se realiza copiando únicamente el camino que conduce hasta la propiedad modificada:

setProducto({
  ...producto,
  proveedor: {
    ...producto.proveedor,
    contacto: {
      ...producto.proveedor.contacto,
      ciudad: nuevoValor
    }
  }
});

---

## 3. R8 usa un valor derivado (hayCambios) en lugar de un useState. ¿Qué problemas aparecerían si se hubiera guardado en un estado?

Si hayCambios se guardara en un useState, habría que mantener sincronizado manualmente ese estado con producto.

Esto produciría un estado redundante porque hayCambios puede calcularse directamente comparando producto con productoInicial.

También existiría el riesgo de que producto cambiara y hayCambios quedara temporalmente con un valor incorrecto si alguna actualización olvidara modificarlo.

Por eso es mejor calcular:

const hayCambios =
  JSON.stringify(producto) !== JSON.stringify(productoInicial);

El instructivo indica que R8 debe resolverse mediante un valor derivado durante el render y no mediante un estado nuevo.

---

## 4. ¿Por qué el manejador genérico necesita el atributo name en el input? ¿Qué pasa si dos inputs tienen el mismo name?

El atributo name permite identificar qué propiedad del objeto debe modificarse.

El manejador obtiene:

const { name, value } = e.target;

y utiliza name como propiedad calculada:

setProducto({
  ...producto,
  [name]: value
});

De esta manera un solo manejador puede controlar varios campos.

Si dos inputs tienen el mismo name, ambos intentarían modificar la misma propiedad del objeto. Por ejemplo, si dos campos tienen name="nombre", el valor escrito en cualquiera de ellos actualizaría producto.nombre.

Por eso cada input debe tener un name que corresponda de manera única a la propiedad que representa.

---

## 5. Si el tipo Producto tuviera veinte campos anidados en cinco niveles, ¿qué haría distinto? Proponga una alternativa concreta y defiéndala.

Si Producto tuviera veinte campos distribuidos en cinco niveles, evitaría mantener una estructura tan profundamente anidada si esos datos necesitan editarse frecuentemente.

Una alternativa concreta sería diseñar un estado más plano, separando los datos que realmente necesitan actualizarse. Esto reduciría la cantidad de spreads necesarios y haría los manejadores más sencillos.

Otra alternativa profesional sería utilizar Immer con useImmer, porque permite escribir actualizaciones que parecen mutaciones pero internamente produce nuevos objetos de forma inmutable.

Sin embargo, en este taller se utiliza deliberadamente spread para aprender primero cómo funciona la inmutabilidad. Por eso la opción que aplicaría en el ejercicio es mantener spread y, para un proyecto real con estructuras mucho más profundas, considerar Immer o rediseñar el estado para hacerlo más plano.

