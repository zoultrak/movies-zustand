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
pos-app-trea
├─ .next
│  └─ dev
│     ├─ build
│     │  ├─ chunks
│     │  │  ├─ [root-of-the-server]__51225daf._.js
│     │  │  ├─ [turbopack-node]_transforms_postcss_ts_6920245c._.js
│     │  │  ├─ [turbopack-node]_transforms_webpack-loaders_ts_1efa112f._.js.map
│     │  │  ├─ [turbopack]_runtime.js
│     │  │  ├─ [turbopack]_runtime.js.map
│     │  │  ├─ fa5e3_50b583e6._.js
│     │  │  └─ fa5e3_50b583e6._.js.map
│     │  ├─ package.json
│     │  ├─ postcss.js
│     │  ├─ postcss.js.map
│     │  ├─ webpack-loaders.js
│     │  └─ webpack-loaders.js.map
│     ├─ build-manifest.json
│     ├─ cache
│     │  ├─ .rscinfo
│     │  ├─ next-devtools-config.json
│     │  └─ turbopack
│     │     └─ 8227f85d
│     │        ├─ 00001297.sst
│     │        ├─ 00001298.sst
│     │        ├─ 00001299.meta
│     │        ├─ 00001300.meta
│     │        ├─ 00001301.meta
│     │        ├─ CURRENT
│     │        └─ LOG
│     ├─ fallback-build-manifest.json
│     ├─ lock
│     ├─ logs
│     │  └─ next-development.log
│     ├─ package.json
│     ├─ prerender-manifest.json
│     ├─ routes-manifest.json
│     ├─ server
│     │  ├─ app
│     │  │  ├─ _not-found
│     │  │  │  ├─ page
│     │  │  │  │  ├─ app-paths-manifest.json
│     │  │  │  │  ├─ build-manifest.json
│     │  │  │  │  ├─ next-font-manifest.json
│     │  │  │  │  ├─ react-loadable-manifest.json
│     │  │  │  │  └─ server-reference-manifest.json
│     │  │  │  ├─ page.js
│     │  │  │  ├─ page.js.map
│     │  │  │  └─ page_client-reference-manifest.js
│     │  │  ├─ api
│     │  │  │  └─ products
│     │  │  │     ├─ route
│     │  │  │     │  ├─ app-paths-manifest.json
│     │  │  │     │  ├─ build-manifest.json
│     │  │  │     │  └─ server-reference-manifest.json
│     │  │  │     ├─ route.js
│     │  │  │     ├─ route.js.map
│     │  │  │     └─ route_client-reference-manifest.js
│     │  │  ├─ counter
│     │  │  │  ├─ page
│     │  │  │  │  ├─ app-paths-manifest.json
│     │  │  │  │  ├─ build-manifest.json
│     │  │  │  │  ├─ next-font-manifest.json
│     │  │  │  │  ├─ react-loadable-manifest.json
│     │  │  │  │  └─ server-reference-manifest.json
│     │  │  │  ├─ page.js
│     │  │  │  ├─ page.js.map
│     │  │  │  └─ page_client-reference-manifest.js
│     │  │  ├─ page
│     │  │  │  ├─ app-paths-manifest.json
│     │  │  │  ├─ build-manifest.json
│     │  │  │  ├─ next-font-manifest.json
│     │  │  │  ├─ react-loadable-manifest.json
│     │  │  │  └─ server-reference-manifest.json
│     │  │  ├─ page.js
│     │  │  ├─ page.js.map
│     │  │  ├─ page_client-reference-manifest.js
│     │  │  ├─ productos
│     │  │  │  ├─ [id]
│     │  │  │  │  ├─ page
│     │  │  │  │  │  ├─ app-paths-manifest.json
│     │  │  │  │  │  ├─ build-manifest.json
│     │  │  │  │  │  ├─ next-font-manifest.json
│     │  │  │  │  │  ├─ react-loadable-manifest.json
│     │  │  │  │  │  └─ server-reference-manifest.json
│     │  │  │  │  ├─ page.js
│     │  │  │  │  ├─ page.js.map
│     │  │  │  │  └─ page_client-reference-manifest.js
│     │  │  │  ├─ page
│     │  │  │  │  ├─ app-paths-manifest.json
│     │  │  │  │  ├─ build-manifest.json
│     │  │  │  │  ├─ next-font-manifest.json
│     │  │  │  │  ├─ react-loadable-manifest.json
│     │  │  │  │  └─ server-reference-manifest.json
│     │  │  │  ├─ page.js
│     │  │  │  ├─ page.js.map
│     │  │  │  └─ page_client-reference-manifest.js
│     │  │  └─ usuario
│     │  │     ├─ page
│     │  │     │  ├─ app-paths-manifest.json
│     │  │     │  ├─ build-manifest.json
│     │  │     │  ├─ next-font-manifest.json
│     │  │     │  ├─ react-loadable-manifest.json
│     │  │     │  └─ server-reference-manifest.json
│     │  │     ├─ page.js
│     │  │     ├─ page.js.map
│     │  │     └─ page_client-reference-manifest.js
│     │  ├─ app-paths-manifest.json
│     │  ├─ chunks
│     │  │  ├─ Imágenes_pos-app__next-internal_server_app_api_products_route_actions_c09e0574.js
│     │  │  ├─ Imágenes_pos-app__next-internal_server_app_api_products_route_actions_c09e0574.js.map
│     │  │  ├─ [root-of-the-server]__81e8fb81._.js
│     │  │  ├─ [root-of-the-server]__81e8fb81._.js.map
│     │  │  ├─ [root-of-the-server]__e34883e3._.js
│     │  │  ├─ [root-of-the-server]__e34883e3._.js.map
│     │  │  ├─ [turbopack]_runtime.js
│     │  │  ├─ [turbopack]_runtime.js.map
│     │  │  ├─ _next-internal_server_app_api_products_route_actions_9a81c53e.js
│     │  │  ├─ _next-internal_server_app_api_products_route_actions_9a81c53e.js.map
│     │  │  ├─ fa5e3_next_ca575a3b._.js
│     │  │  ├─ fa5e3_next_ca575a3b._.js.map
│     │  │  └─ ssr
│     │  │     ├─ Imágenes_pos-app__next-internal_server_app_page_actions_4f8b892c.js
│     │  │     ├─ Imágenes_pos-app__next-internal_server_app_page_actions_4f8b892c.js.map
│     │  │     ├─ Imágenes_pos-app__next-internal_server_app_productos_[id]_page_actions_8c0014eb.js
│     │  │
│     │  │     ├─ fa5e3_next_dist_client_components_builtin_unauthorized_72030a30.js
│     │  │     ├─ fa5e3_next_dist_client_components_builtin_unauthorized_72030a30.js.map
│     │  │     ├─ fa5e3_next_dist_f5e7a5c5._.js
│     │  │     └─ fa5e3_next_dist_f5e7a5c5._.js.map
│     │  ├─ interception-route-rewrite-manifest.js
│     │  ├─ middleware-build-manifest.js
│     │  ├─ middleware-manifest.json
│     │  ├─ next-font-manifest.js
│     │  ├─ next-font-manifest.json
│     │  ├─ pages
│     │  │  ├─ _app
│     │  │  │  ├─ build-manifest.json
│     │  │  │  ├─ client-build-manifest.json
│     │  │  │  ├─ next-font-manifest.json
│     │  │  │  ├─ pages-manifest.json
│     │  │  │  └─ react-loadable-manifest.json
│     │  │  ├─ _app.js
│     │  │  ├─ _app.js.map
│     │  │  ├─ _document
│     │  │  │  ├─ next-font-manifest.json
│     │  │  │  ├─ pages-manifest.json
│     │  │  │  └─ react-loadable-manifest.json
│     │  │  ├─ _document.js
│     │  │  ├─ _document.js.map
│     │  │  ├─ _error
│     │  │  │  ├─ build-manifest.json
│     │  │  │  ├─ client-build-manifest.json
│     │  │  │  ├─ next-font-manifest.json
│     │  │  │  ├─ pages-manifest.json
│     │  │  │  └─ react-loadable-manifest.json
│     │  │  ├─ _error.js
│     │  │  └─ _error.js.map
│     │  ├─ pages-manifest.json
│     │  ├─ server-reference-manifest.js
│     │  └─ server-reference-manifest.json
│     ├─ static
│     │  ├─ chunks
│     │  │  ├─ Imágenes_pos-app_25bad931._.js.map
│     │  │  ├─ _7309cc0d._.js
│     │  │  ├─ pages
│     │  │  │  ├─ _app.js
│     │  │  │  └─ _error.js
│     │  │  ├─ pages__app_0fce199e._.js.map
│     │  │  ├─ pages__app_2da965e7._.js
│     │  │  ├─ pages__error_2da965e7._.js
│     │  │  ├─ pages__error_af01c4e3._.js.map
│     │  │  ├─ turbopack-Imágenes_pos-app_25bad931._.js
│     │  │  ├─ turbopack-_23a915ee._.js
│     │  │  ├─ turbopack-pages__app_0fce199e._.js
│     │  │  └─ turbopack-pages__error_af01c4e3._.js
│     │  ├─ development
│     │  │  ├─ _buildManifest.js
│     │  │  ├─ _clientMiddlewareManifest.json
│     │  │  └─ _ssgManifest.js
│     │  └─ media
│     │     ├─ 4fa387ec64143e14-s.c1fdd6c2.woff2
│     │     ├─ 7178b3e590c64307-s.b97b3418.woff2
│     │     ├─ 797e433ab948586e-s.p.dbea232f.woff2
│     │     ├─ 8a480f0b521d4e75-s.8e0177b5.woff2
│     │     ├─ bbc41e54d2fcbd21-s.799d8ef8.woff2
│     │     ├─ caa3a2e1cccd8315-s.p.853070df.woff2
│     │     └─ favicon.0b3bf435.ico
│     ├─ trace
│     └─ types
│        ├─ cache-life.d.ts
│        ├─ routes.d.ts
│        └─ validator.ts
├─ README.md
├─ app
│  ├─ api
│  │  └─ products
│  │     └─ route.ts
│  ├─ counter
│  │  └─ page.tsx
│  ├─ favicon.ico
│  ├─ globals.css
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ peliculas
│  │  ├─ [id]
│  │  │  └─ page.tsx
│  │  └─ page.tsx
│  ├─ productos
│  │  ├─ [id]
│  │  │  └─ page.tsx
│  │  └─ page.tsx
│  └─ usuario
│     └─ page.tsx
├─ components
│  ├─ ProductCard.tsx
│  └─ ProductList.tsx
├─ data
│  └─ products.json
├─ eslint.config.mjs
├─ lib
│  └─ storage.ts
├─ next.config.ts
├─ package-lock.json
├─ package.json
├─ pos-app.zip
├─ postcss.config.mjs
├─ public
│  ├─ file.svg
│  ├─ globe.svg
│  ├─ next.svg
│  ├─ vercel.svg
│  └─ window.svg
├─ store
│  ├─ counterStore.ts
│  ├─ moviesStore.ts
│  ├─ productStore.ts
│  └─ userStore.ts
├─ tailwind.config.js
├─ tsconfig.json
├─ types
│  └─ product.ts
└─ vitest.config.ts

/home/einzieg/Documentos/pos-app-trea/README.md

```
# movies-zustand
