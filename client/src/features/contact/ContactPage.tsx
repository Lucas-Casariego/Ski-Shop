import { decrement, increment } from "./counterReducer"
import { Button, Typography } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../app/store/store";


// En Resumen
//   Este componente es un ejemplo perfecto de cómo funciona Redux en la práctica:
//   -   No tiene estado propio (useState). Su estado "vive" en Redux.
//   -   Usa useAppSelector para leer el estado que necesita.
//   -   Usa useAppDispatch junto con los "Action Creators" (increment, decrement) para solicitar
//   cambios en ese estado.

// Es un componente "tonto" en el buen sentido: su única responsabilidad es mostrar datos y decirle
//   a Redux cuándo el usuario quiere cambiarlos. Toda la lógica de negocio está encapsulada en el reducer.

export default function ContactPage() {
//   useAppSelector: Es el hook (tipado) que importamos de nuestro store.ts. Su única función es
//   permitirnos extraer (seleccionar) datos del store de Redux. 
//   del objeto de estado global completo (state) extaemos la porción "counter" q nos interesa 
//   accedemos al attr data del estado del slice counter
    const {data} = useAppSelector(state => state.counter);
//   useAppDispatch: Este hook nos da acceso a la función dispatch del store. La función dispatch
//   es la única manera de iniciar un cambio de estado en Redux. No puedes modificar el estado directamente
    const dispatch = useAppDispatch();

    return (
        <>
            <Typography>
                Contact Page
            </Typography>
            <Typography variant="body1">
                The data is: {data}
            </Typography>
            <Button onClick={() => dispatch(decrement(1))} color="error">Decrement</Button>
            <Button onClick={() => dispatch(increment(1))} color="secondary">Increment</Button>
            <Button onClick={() => dispatch(increment(5))} color="primary">Increment by 5</Button>
        </>
    )
}