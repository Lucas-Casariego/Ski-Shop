import { AppBar, Badge, Box, IconButton, LinearProgress, List, ListItem, Toolbar, Typography } from "@mui/material";
import { DarkMode, LightMode, ShoppingCart } from '@mui/icons-material';
import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/store";
import { setDarkMode } from "./uiSlice";

const midLinks = [
    { title: 'catalog', path: '/catalog' },
    { title: 'about', path: '/about' },
    { title: 'contact', path: '/contact' },
]

const rightLinks = [
    { title: 'login', path: '/login' },
    { title: 'register', path: '/register' }
]

const navStyles = {
    color: 'inherit',
    typography: 'h6',
    textDecoration: 'none',
    '&:hover': {
        color: 'grey.500'
    },
    '&.active': {
        color: '#baecf9'
    }
}


export default function NavBar() {

    const {isLoading,darkMode} = useAppSelector(state => state.ui);
    const dispatch = useAppDispatch();

    return (
        <AppBar position="fixed">
            <Toolbar sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <Box display='flex' alignItems='center'>
                    <Typography component={NavLink} sx={navStyles} to='/' variant="h6">RE-STORE</Typography>
                    {/* setDarkMode por detras manda: { type: "user/login", payload: (en este caso no corresponde el payload) } */}
                    <IconButton onClick={() => dispatch(setDarkMode())}>
                        {darkMode ? <DarkMode /> : <LightMode sx={{ color: 'yellow' }} />}
                    </IconButton>
                </Box>

                <List sx={{ display: 'flex' }}>
                    {midLinks.map(({ title, path }) => (
                        <ListItem
                            component={NavLink}
                            to={path}
                            key={path}
                            sx={navStyles}
                        >
                            {title.toUpperCase()}
                        </ListItem>
                    ))}
                </List>

                <Box display='flex' alignItems='center'>
                    <IconButton size="large" sx={{ color: 'inherit' }}>
                        <Badge badgeContent='4' color="secondary">
                            <ShoppingCart />
                        </Badge>
                    </IconButton>

                    <List sx={{ display: 'flex' }}>
                        {rightLinks.map(({ title, path }) => (
                            <ListItem
                                component={NavLink}
                                to={path}
                                key={path}
                                sx={navStyles}
                            >
                                {title.toUpperCase()}
                            </ListItem>
                        ))}
                    </List>
                </Box>

            </Toolbar>
            {isLoading && (
                <Box sx={{width: '100%'}}>
                    <LinearProgress color="secondary" />
                </Box>
            )}
        </AppBar>

    )
}


//  ### El Flujo Completo (Aquí es donde todo se une)

//   Ahora podemos ver la secuencia completa que conecta todos los archivos que hemos analizado:


//    1. El Disparador: Un usuario navega a la página del catálogo. El componente Catalog.tsx se monta.
//   La belleza de este patrón es el desacoplamiento.
//   -   El componente Catalog.tsx no sabe ni le importa que existe una barra de progreso.
//   -   El componente NavBar.tsx no sabe ni le importa qué causó el estado de carga (podría haber
//   sido la página de catálogo, la de detalles, o cualquier otra cosa).


//   Ambos componentes solo se comunican indirectamente a través del store central de Redux. Esto hace
//   que tu código sea increíblemente modular y fácil de mantener.