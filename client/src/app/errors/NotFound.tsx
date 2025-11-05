import { SearchOff } from '@mui/icons-material';
import { Button, Paper, Typography } from '@mui/material';
import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
    return (
        <Paper sx={{ height: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', p: 6}}>
            <SearchOff color="primary" sx={{ fontSize: 100 }} />
            <Typography variant="h3" gutterBottom>
                Oops - We could not find what you were looking for
            </Typography>
            <Button fullWidth component={Link} to="/catalog">
                Go back to shop
            </Button>
        </Paper>
    );
};

export default NotFound;