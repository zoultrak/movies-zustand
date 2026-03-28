# Zustand: Gestión de Estado Simple y Potente

Zustand es una librería de gestión de estado para React pequeña, rápida y escalable. Se basa en hooks y elimina gran parte del boilerplate asociado a otras soluciones como Redux.

## ¿Qué es Zustand?

Zustand (que significa "estado" en alemán) es una solución minimalista que utiliza un modelo de tienda (store) centralizado. A diferencia de Context API o Redux, no requiere envolver la aplicación en "Providers", lo que simplifica la estructura de componentes.

## Beneficios en Next.js

Usar Zustand en un proyecto de Next.js ofrece varias ventajas clave:

1.  **Cero Boilerplate**: No se necesitan acciones, reductores ni tipos complejos para empezar.
2.  **Rendimiento Optimizado**: Zustand permite suscripciones selectivas. Los componentes solo se re-renderizan cuando cambia la parte específica del estado que están escuchando.
3.  **Sin Anidamiento de Providers**: Al no depender de un `Provider` en el layout, se evita el "Provider Hell" y se mantiene el árbol de componentes limpio.
4.  **Fácil Integración con SSR**: Aunque es principalmente para el cliente, Zustand se integra bien con Next.js mediante patrones de hidratación sencillos.
5.  **Pequeño Tamaño**: Es extremadamente ligero (~1KB minified), lo que ayuda a mantener los bundles pequeños.

## Sintaxis Básica

Para usar Zustand, primero se crea un "store" usando la función `create`.

```javascript
import { create } from "zustand";

// Definición del Store
const useStore = create((set) => ({
  count: 0,
  inc: () => set((state) => ({ count: state.count + 1 })),
  dec: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));
```

El código anterior define un store llamado `useStore` que tiene un estado `count` y tres acciones `inc`, `dec` y `reset`.
Las acciones inc, dec y reset son funciones que modifican el estado count. Éstas pueden ser síncronas o asíncronas. En el caso de las acciones asíncronas, se puede usar `async/await`.
Las acciones inc, dec y reset pueden ser invocadas desde cualquier componente que use el store.

### Uso en Componentes

Para usar el store en un componente, se debe importar y usar el hook `useStore`.

```javascript
function Counter() {
  const { count, inc, dec } = useStore();

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={inc}>Incrementar</button>
      <button onClick={dec}>Decrementar</button>
    </div>
  );
}
```

El código anterior define un componente llamado `Counter` que usa el store `useStore` para obtener el estado `count` y las acciones `inc`, `dec` y `reset`.

```


```

# movies-zustand
