import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Stack,
  Box,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import { mockBookings } from '../data/mockBookings';

const statusColors = {
  Confirmed: 'success',
  Pending: 'warning',
  Cancelled: 'error',
};

// 8px-based spacing
const spacing = {
  xs: '8px',
  sm: '16px',
  md: '24px',
  lg: '32px',
};

function BookingListPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredBookings = useMemo(() => {
    return mockBookings.filter((booking) => {
      const matchesSearch =
        booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.propertyName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || booking.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  const handleBookingClick = (bookingId) => {
    navigate(`/booking/${bookingId}`);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
        <Toolbar sx={{ minHeight: 56, paddingLeft: spacing.sm, paddingRight: spacing.sm }}>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontSize: '20px', fontWeight: 600 }}>
            Agoda Booking Support Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Stack spacing={3}>
          <Typography variant="h5" component="h1" sx={{ fontSize: '20px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Bookings
          </Typography>

          <Grid container spacing={2} alignItems="flex-end">
            <Grid item xs={0} md={8} sx={{ pl: 0, pr: 0 }}>
              <TextField
                fullWidth
                label="Search bookings"
                variant="outlined"
                size="medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by booking ID, guest name, or property..."
                sx={{
                  '& .MuiInputBase-root': { height: 56, minHeight: 56, display: 'flex', alignItems: 'center' },
                  '& .MuiInputBase-input': {
                    fontSize: '14px',
                    fontWeight: 400,
                    padding: '18px 16px',
                    boxSizing: 'border-box',
                    height: '100%',
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth sx={{ '& .MuiInputBase-root': { height: 56, minHeight: 56 } }}>
                <InputLabel>Status Filter</InputLabel>
                <Select
                  value={statusFilter}
                  label="Status Filter"
                  onChange={(e) => setStatusFilter(e.target.value)}
                  size="medium"
                >
                  <MenuItem value="All">All</MenuItem>
                  <MenuItem value="Confirmed">Confirmed</MenuItem>
                  <MenuItem value="Pending">Pending</MenuItem>
                  <MenuItem value="Cancelled">Cancelled</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          <Typography variant="body2" sx={{ color: '#999999', fontSize: '14px', fontWeight: 400, marginTop: spacing.xs, lineHeight: 1.2 }}>
            Showing {filteredBookings.length} booking(s)
          </Typography>

          <TableContainer component={Paper} elevation={1} sx={{ borderRadius: '8px', overflow: 'hidden' }}>
            <Table aria-label="Bookings list">
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableCell sx={{ fontSize: '14px', fontWeight: 600, padding: spacing.sm }}>Booking ID</TableCell>
                  <TableCell sx={{ fontSize: '14px', fontWeight: 600, padding: spacing.sm }}>Guest Name</TableCell>
                  <TableCell sx={{ fontSize: '14px', fontWeight: 600, padding: spacing.sm }}>Property</TableCell>
                  <TableCell sx={{ fontSize: '14px', fontWeight: 600, padding: spacing.sm }}>Check-in</TableCell>
                  <TableCell sx={{ fontSize: '14px', fontWeight: 600, padding: spacing.sm }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredBookings.map((booking) => (
                  <TableRow
                    key={booking.id}
                    sx={{
                      cursor: 'pointer',
                      '&:hover': { backgroundColor: '#fafafa' },
                      '&:focus-within': { outline: '1px solid #1976d2', outlineOffset: '-1px' },
                    }}
                    onClick={() => handleBookingClick(booking.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleBookingClick(booking.id);
                      }
                    }}
                    tabIndex={0}
                  >
                    <TableCell sx={{ fontSize: '14px', fontWeight: 400, padding: spacing.sm }}>{booking.id}</TableCell>
                    <TableCell sx={{ fontSize: '14px', fontWeight: 400, padding: spacing.sm }}>{booking.guestName}</TableCell>
                    <TableCell sx={{ fontSize: '14px', fontWeight: 400, padding: spacing.sm }}>{booking.propertyName}</TableCell>
                    <TableCell sx={{ fontSize: '14px', fontWeight: 400, padding: spacing.sm }}>
                      {new Date(booking.checkIn).toLocaleDateString()}
                    </TableCell>
                    <TableCell sx={{ fontSize: '14px', fontWeight: 400, padding: spacing.sm }}>
                      <Chip
                        label={booking.status}
                        color={statusColors[booking.status]}
                        size="small"
                        sx={{ fontSize: '14px', fontWeight: 400 }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {filteredBookings.length === 0 && (
            <Box sx={{ textAlign: 'center', paddingTop: spacing.lg, paddingBottom: spacing.lg }}>
              <Typography variant="body1" sx={{ color: '#999', fontSize: '14px', fontWeight: 400 }}>
                No bookings found matching your criteria.
              </Typography>
            </Box>
          )}
        </Stack>
      </Container>
    </Box>
  );
}

export default BookingListPage;
