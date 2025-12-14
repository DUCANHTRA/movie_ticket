import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import useAppStore from './store/store';

import LoginScreen from './components/LoginScreen';
import RegisterScreen from './components/RegisterScreen';
import MovieDetailScreen from './components/MovieDetailScreen';
import SeatSelectionScreen from './components/SeatSelectionScreen';
import BookingConfirmationScreen from './components/BookingConfirmationScreen';
import UserBookingsScreen from './components/UserBookingsScreen';
import HomeScreen from './components/HomeScreen';
import AdminRoute from './components/AdminRoute';
import AdminDashboardScreen from './components/admin/AdminDashboardScreen';
import AdminMovieList from './components/admin/AdminMovieList';
import AdminShowtimeList from './components/admin/AdminShowtimeList';
import AdminBookingList from './components/admin/AdminBookingList';


function App() {
  const setUser = useAppStore((state) => state.setUser);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
  }, [setUser]);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
          <Route path="/" element={<HomeScreen />} exact />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/register" element={<RegisterScreen />} />
          <Route path="/movie/:id" element={<MovieDetailScreen />} />
          <Route path="/book/:id" element={<SeatSelectionScreen />} />
          <Route path="/confirm-booking/:id" element={<BookingConfirmationScreen />} />
          <Route path="/my-bookings" element={<UserBookingsScreen />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminRoute />}>
            <Route index element={<AdminDashboardScreen />} />
            <Route path="movies" element={<AdminMovieList />} />
            <Route path="showtimes" element={<AdminShowtimeList />} />
            <Route path="bookings" element={<AdminBookingList />} />
          </Route>
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;