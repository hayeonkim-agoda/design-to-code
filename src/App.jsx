import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import BookingListPage from './pages/BookingListPage';
import BookingDetailsPage from './pages/BookingDetailsPage';
import ModifyBookingPage from './pages/ModifyBookingPage';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    success: {
      main: '#2e7d32',
    },
    warning: {
      main: '#ed6c02',
    },
    error: {
      main: '#d32f2f',
    },
  },
  typography: {
    h4: { fontSize: '20px', fontWeight: 600 },
    h5: { fontSize: '20px', fontWeight: 600 },
    h6: { fontSize: '20px', fontWeight: 600 },
    body1: { fontSize: '14px', fontWeight: 400 },
    body2: { fontSize: '14px', fontWeight: 400 },
    subtitle2: { fontSize: '14px', fontWeight: 400 },
    caption: { fontSize: '14px', fontWeight: 400 },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router basename="/design-to-code">
        <Routes>
          <Route path="/" element={<BookingListPage />} />
          <Route path="/booking/:id" element={<BookingDetailsPage />} />
          <Route path="/booking/:id/edit" element={<ModifyBookingPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
