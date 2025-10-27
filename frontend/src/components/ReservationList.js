import React, { useEffect, useState } from 'react';
import { Box, Typography, List, ListItem, ListItemText } from '@mui/material';

function ReservationList() {
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    const fetchReservations = async () => {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/reservations', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setReservations(data);
    };
    fetchReservations();
  }, []);

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Existing Reservations
      </Typography>
      <List>
        {reservations.map((res, index) => (
          <ListItem key={index}>
            <ListItemText primary={`${res.name} - ${res.date} at ${res.time} (Table ${res.table})`} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default ReservationList;
