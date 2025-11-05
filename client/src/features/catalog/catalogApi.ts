import { createApi } from "@reduxjs/toolkit/query/react";
import type { Product } from "../../app/models/product";
import { baseQueryWithErrorHandling } from "../../app/api/baseApi";

//  #### 1. createApi
//   Esta es la función principal de RTK Query para definir un "API slice".

export const catalogApi = createApi({
    // el nombre que tendrá este slice en el store de Redux. (cumple el mismo rol que 'name' en createSlice)
    reducerPath: 'catalogApi',
//   Le estamos diciendo a createApi: "Para todas las peticiones que definas aquí, no uses un fetch simple, usa nuestra
//   función baseQueryWithErrorHandling como motor". Gracias a esto, todos los endpoints de este
//   archivo obtendrán automáticamente la funcionalidad de loading y error handling.
    baseQuery: baseQueryWithErrorHandling,
    // Aquí es donde defines cada llamada a la API como una función.
    endpoints: (builder) => ({
//      Se define una operación de tipo query (consulta de datos). La función query
//   devuelve la parte final de la URL: 'products'. RTK Query la combinará con la baseUrl para hacer
//   la petición a https://localhost:5001/api/products.
        fetchProducts: builder.query<Product[], void>({
            query: () => ({url: 'products'})
        }),
        // Similar, pero esta recibe un productId y construye la URL dinámicamente.
        fetchProductsDetails: builder.query<Product, number>({
            query: (productId) => `products/${productId}`
        })
    })
})

export const {useFetchProductsDetailsQuery, useFetchProductsQuery} = catalogApi



// Pregunta ChatGpt 
// El hook gestiona internamente los estados de carga, error y los propios       │
// │      datos. como hace eso ? como invoca al isLoading ?                      │
// ╰─────────────────────────────────────────────────────────────────────────────╯

// ✦ ¡Excelente pregunta! Querer saber el "cómo" es lo que te hará entenderlo de verdad.


//   El hook no es magia, es una fachada (una "capa de abstracción") muy bien diseñada que utiliza
//   todos los principios de Redux que ya hemos visto (dispatch, reducers, selectors) por debajo.

//   Aquí está la secuencia de eventos "detrás de cámaras" cuando tu componente llama a
//   useFetchProductsQuery() por primera vez:

//   ### Paso 1: El Componente se Renderiza y Llama al Hook


//   Tu componente Catalog se monta y ejecuta esta línea:
//   const {data, isLoading} = useFetchProductsQuery();

//   ### Paso 2: El Hook Revisa el Store y Despacha una Acción


//    1. El hook useFetchProductsQuery mira dentro del store de Redux, en la porción state.catalogApi.
//    1. El Middleware Intercepta: El catalogApi.middleware que registramos en store.ts intercepta esta
//       acción "pending". Su trabajo es ejecutar la función baseQuery que le configuramos
//       (baseQueryWithErrorHandling).
//   `json
//       "catalogApi": {
//         "queries": {
//           "fetchProducts(undefined)": { "status": "pending", "isLoading": true }
//         }
//       }
//       `

//   ### Paso 4: El Hook Lee el Nuevo Estado y lo Devuelve al Componente


//    1. El hook useFetchProductsQuery también usa useSelector internamente para estar suscrito a esa
//       parte específica del estado (state.catalogApi.queries['fetchProducts(undefined)']).
//   Paso 5: La Petición Termina y se Despachan Más Acciones
//    1. Mientras tanto, la llamada fetch dentro de nuestro baseQuery termina (supongamos que con éxito).
//   `json
//       "catalogApi": {
//         "queries": {
//           "fetchProducts(undefined)": { "status": "fulfilled", "isLoading": false, "data": [...] }
//         }
//       }
//       `

//   ### Paso 6: El Componente se Vuelve a Renderizar


//    1. El hook useFetchProductsQuery, que estaba suscrito a estos cambios, detecta la nueva
//       actualización del estado.
//   En resumen: El hook orquesta todo el proceso. Despacha acciones para indicar el inicio y el fin
//   de la petición, y usa un selector para leer el estado detallado de esa petición (pendiente,
//   éxito, error) que los reducers van actualizando en el store. No es magia, es una coreografía muy
//   inteligente de todos los principios de Redux.