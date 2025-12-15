
# Online Movie Ticket Booking System

This is a full-stack online movie ticket booking system with a React frontend and a Node.js/Express backend.

## Features (MVP)

### User Features:
- User Authentication (Register/Login)
- Movie Listing
- Showtimes for each movie
- Interactive Seat Selection
- Booking Confirmation
- User Booking History

### Admin Features:
- Admin Dashboard
- Add/Update Movies
- Add/Update Showtimes
- View and Manage Bookings

## Technical Stack

### Frontend:
- **React**: Frontend library
- **Vite**: Build tool
- **TailwindCSS**: CSS framework
- **Zustand**: Frontend local state management
- **React Query v5**: Data fetching, caching, and mutations
- **React Router Dom**: For navigation

### Backend:
- **Node.js + Express**: Backend server
- **MongoDB (with Mongoose)**: Database
- **Morgan**: HTTP request logger
- **dotenv**: Environment variable management
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT for authentication

## Project Structure

```
a10-movie_ticket/
├─ server/
│  ├─ config/
│  │  └─ db.js                 # MongoDB connection
│  ├─ controllers/             
│  │  ├─ adminController.js
│  │  ├─ authController.js
│  │  ├─ movieController.js
│  │  ├─ showtimeController.js
│  │  └─ bookingController.js
│  ├─ models/
│  │  ├─ User.js
│  │  ├─ Movie.js
│  │  ├─ Showtime.js
│  │  └─ Booking.js
│  ├─ routes/
│  │  ├─ adminRoutes.js
│  │  ├─ auth.js
│  │  ├─ movie.js
│  │  ├─ showtime.js
│  │  └─ booking.js
│  ├─ seeders/
│  │  ├─ seed.js
│  │  ├─ seed2.js
│  │  ├─ seedBookings.js
│  │  ├─ seedMovies.js
│  │  ├─ seedShowtimes.js
│  │  └─ seedUsers.js
│  ├─ middleware/
│  │  ├─ auth.js               # JWT protect middleware
│  │  └─ errorMiddleware.js    # Error handling middleware
│  ├─ utils/
│  │  ├─ asyncHandler.js       # Utility for handling async Express routes
│  │  └─ generateToken.js      # Utility for generating JWT tokens
│  ├─ app.js                    # Express app with Morgan logging
│  └─ server.js                 # entry point
├─ client/
│  ├─ public/
│  │  └─ ...
│  ├─ src/
│  │  ├─ api/
│  │  │  ├─ adminApi.js
│  │  │  ├─ authApi.js
│  │  │  ├─ movieApi.js
│  │  │  ├─ showtimeApi.js
│  │  │  └─ bookingApi.js
│  │  ├─ components/
│  │  │  ├─ AdminRoute.jsx
│  │  │  ├─ Header.jsx
│  │  │  ├─ HomeScreen.jsx
│  │  │  ├─ LoginScreen.jsx
│  │  │  ├─ RegisterScreen.jsx
│  │  │  ├─ MovieDetailScreen.jsx
│  │  │  ├─ SeatSelectionScreen.jsx
│  │  │  ├─ BookingConfirmationScreen.jsx
│  │  │  ├─ UserBookingsScreen.jsx
│  │  │  └─ admin/
│  │  │    ├─ AdminBookingList.jsx
│  │  │    ├─ AdminDashboardScreen.jsx
│  │  │    ├─ AdminMovieForm.jsx
│  │  │    ├─ AdminMovieList.jsx
│  │  │    ├─ AdminShowtimeForm.jsx
│  │  │    └─ AdminShowtimeList.jsx
│  │  ├─ hooks/
│  │  │  ├─ useAuth.js
│  │  │  ├─ useBooking.js
│  │  │  ├─ useMovie.js
│  │  │  ├─ useShowtime.js
│  │  │  └─ admin/
│  │  │    ├─ useAdminBookings.js
│  │  │    ├─ useAdminMovies.js
│  │  │    └─ useAdminShowtimes.js
│  │  ├─ store/
│  │  │  └─ store.js             # Zustand store
│  │  ├─ App.jsx
│  │  ├─ main.jsx
│  │  └─ index.css
│  └─ ... (other frontend config)
├─ requirements/
├─ .qodo/
├─ vercel.json
├─ .env                          # environment variables
└─ README.md
```

## Setup and Run

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd a10-movie_ticket
    ```

2.  **Environment Variables:**
    Create a `.env` file in the root directory and add the following:
    ```
    NODE_ENV=development
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/movie_ticket_db
    JWT_SECRET=some_secret_string
    ```
    *   `MONGO_URI`: Your MongoDB connection string. If you're using a local MongoDB, it might be `mongodb://localhost:27017/movie_ticket_db`.
    *   `JWT_SECRET`: A strong, random string for JWT token encryption.

3.  **Backend Setup:**
    ```bash
    cd server
    npm install
    # To import dummy admin user data
    npm run data:import
    ```

4.  **Frontend Setup:**
    ```bash
    cd client
    npm install
    ```

5.  **Run the application:**

    **Start Backend (from `a10-movie_ticket/server` directory):**
    ```bash
    npm start # You might need to add a "start" script to server/package.json
    ```
    _Note: Add `"start": "node server.js"` to your `server/package.json` scripts section if it's not there._

    **Start Frontend (from `a10-movie_ticket/client` directory):**
    ```bash
    npm run dev
    ```

    The frontend will typically run on `http://localhost:5173` (Vite default) and the backend on `http://localhost:5000`.

## MongoDB Atlas (Cloud Database - Optional)

For a cloud-hosted MongoDB, you can use MongoDB Atlas.
1.  Sign up and create a new cluster.
2.  Follow the instructions to create a database user and whitelist your IP address.
3.  Get your connection string and replace `MONGO_URI` in your `.env` file.

## Important Note

This project is an MVP. Some features like real payment integration, and real-time seat updates are planned for future enhancements.
Make sure to replace placeholder comments with actual logic and implement proper error handling and UI feedback in a production environment.
