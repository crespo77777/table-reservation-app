import React from 'react';
import { Container, Typography } from '@mui/material';
import ReservationForm from './components/ReservationForm';
import ReservationList from './components/ReservationList';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  return (
    <Container maxWidth="md">
      <Typography variant="h3" align="center" gutterBottom>
        Table Reservation App
      </Typography>
      <Login />
      <Register />
      <ReservationForm />
      <ReservationList />
    </Container>
  );
}

export default App;
