import { fetchBaseQuery, type BaseQueryApi, type FetchArgs } from "@reduxjs/toolkit/query";
import { startLoading, stopLoading } from "../layout/uiSlice";

// baseApi.ts: Es el motor de tus llamadas a la API. Define la configuración y el comportamiento
//   común para todas las peticiones

// Este archivo crea una función base para hacer peticiones (query) que será reutilizada por todos
//   los "API slices" que crees.


// fetchBaseQuery es una utilidad de RTK Query que envuelve a la función fetch nativa del navegador.
//   Su principal ventaja es que puedes pre-configurar la URL base de tu API.
const customBaseQuery = fetchBaseQuery({
    baseUrl: "https://localhost:5001/api"
});

const sleep = () => new Promise(resolve => setTimeout(resolve, 1000));

export const baseQueryWitErrorHandling = async (args: string | FetchArgs, api: BaseQueryApi, extraOptions: object) => {
    api.dispatch(startLoading());
    await sleep();
    const result = await customBaseQuery(args, api, extraOptions);
    if (result.error){
        const {status, data} = result.error;
        console.log({status, data});
    }
    api.dispatch(stopLoading());

    return result;
}