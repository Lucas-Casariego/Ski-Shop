import { createSlice } from "@reduxjs/toolkit";

export type CounterState = {
  data: number;
};

const initialState: CounterState = {
  data: 42
};


export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        increment: (state, action) => {
            state.data += action.payload
        },
        decrement: (state, action) => {
            state.data -= action.payload
        }
    }
})

export const {increment, decrement} = counterSlice.actions;


//  Pregunta ChatGpt: no entiendo el action creators, en el nuevo redux, cual serían los action creator en el archivo    

// ✦ ¡Excelente pregunta! Es la duda más común porque es un poco "mágico".

//   En el nuevo Redux (con Redux Toolkit), tú no escribes los Action Creators, `createSlice` los crea
//   por ti.

//   Vamos a verlo en el código:


//    1. Defines los reducers:
//       export const counterSlice = createSlice({
//           name: 'counter',
//           initialState,
//           reducers: {
//               increment: (state, action) => { // <-- Clave "increment"
//                   state.data += action.payload
//               },
//               decrement: (state, action) => { // <-- Clave "decrement"
//                   state.data -= action.payload
//               }
//           }
//       })


//    2. `createSlice` hace su magia:
//       El resultado de esa generación automática se guarda dentro de una propiedad llamada actions en
//    el objeto que createSlice devuelve.

//       Después de la ejecución de createSlice, el objeto counterSlice.actions se ve así internamente
//   (esto es lo que Redux Toolkit escribe por ti):


//    // Lo que counterSlice.actions contiene (imaginariamente):
//       {
//         increment: (payload) => ({ type: 'counter/increment', payload: payload }),
//         decrement: (payload) => ({ type: 'counter/decrement', payload: payload })
//       }
//    // el 'counter/increment viene del nombre q le dimos al slice (name: 'count') y el nombre del reducer 'increment'

//       ¿Ves? Son exactamente las funciones que en el Redux antiguo tenías que escribir a mano
//   (incrementLegacy).




// Legacy

export function incrementLegacy(amount = 1) {
    return { type: 'increment', payload: amount }
}

export function decrementLegacy(amount = 1) {
    return { type: 'decrement', payload: amount }
}

export default function counterReducer(state = initialState, action: {type: string, payload: number}) {
    switch (action.type) {
        case 'increment':
            return {
                ...state,
                data: state.data + action.payload
            }
        case 'decrement':
            return {
                ...state,
                data: state.data - action.payload
            }
    
        default:
            return state;
    }
    return state;
}