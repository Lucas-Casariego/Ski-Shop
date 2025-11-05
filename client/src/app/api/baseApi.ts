import { fetchBaseQuery, type BaseQueryApi, type FetchArgs } from "@reduxjs/toolkit/query";
import { startLoading, stopLoading } from "../layout/uiSlice";
import { toast } from "react-toastify";
import { router } from "../routes/Routes";

// baseApi.ts: Es el motor de tus llamadas a la API. Define la configuración y el comportamiento
//   común para todas las peticiones

// Este archivo crea una función base para hacer peticiones (query) que será reutilizada por todos
//   los "API slices" que crees.


// fetchBaseQuery es una utilidad de RTK Query que envuelve a la función fetch nativa del navegador.
//   Su principal ventaja es que puedes pre-configurar la URL base de tu API.
const customBaseQuery = fetchBaseQuery({
    baseUrl: "https://localhost:5001/api"
});

type ErrorResponse = | string | { title: string } | { errors: string[]};

const sleep = () => new Promise(resolve => setTimeout(resolve, 1000));

export const baseQueryWithErrorHandling = async (args: string | FetchArgs, api: BaseQueryApi, extraOptions: object) => {
    api.dispatch(startLoading());
    await sleep();
    const result = await customBaseQuery(args, api, extraOptions);
    api.dispatch(stopLoading());

    if (result.error){
        
        const originalStatus = result.error.status === 'PARSING_ERROR' && result.error.originalStatus 
        ? result.error.originalStatus : result.error.status;

        const responseData = result.error.data as ErrorResponse;

        console.log(result.error);
        switch (originalStatus) {
            case 400:
                if (typeof responseData === 'string')  toast.error(responseData);
                else if ('errors' in responseData)  
                    throw Object.values(responseData.errors).flat().join(', ');
                else toast.error(responseData.title);
                break;
            case 401:
                if (typeof responseData === 'object' && 'title' in responseData)  
                    toast.error(responseData.title);
                break;
            case 404:
                if (typeof responseData === 'object' && 'title' in responseData)  
                    router.navigate('/not-found');
                break;
            case 500:
                if (typeof responseData === 'object')  
                    router.navigate('/server-error', { state: { error: responseData } });
                break;
            default:
                toast.error('Something unexpected went wrong');
                break;
        }
    }

    return result;
}