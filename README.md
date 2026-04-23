# EventSync Ticket Booking System

A premium React-based ticket booking application for campus events. This system allows users to view event details and book tickets with real-time availability updates and a MySQL backend.

## Features
- **Event Module**: Browse events with details like department, venue, date, and price.
- **Booking Module**: Secure form with validation (email format, mandatory fields, ticket count).
- **Real-time Updates**: Available ticket count updates immediately after booking.
- **Booking Summary**: Post-booking summary showing attendee name, event, count, and total amount.
- **Responsive Design**: Modern glassmorphic UI built with Vanilla CSS and React.

## Technology Stack
- **Frontend**: React.js (Vite), CSS3 (Modern Glassmorphism)
- **Backend**: Node.js, Express.js
- **Database**: MySQL

## Setup Instructions

### 1. Database Setup
1. Open your MySQL client (e.g., XAMPP, MySQL Workbench).
2. Execute the commands in `database.sql` found in the root directory.
   - This will create the `ticket_booking` database and seed it with dummy events.

### 2. Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `.env`:
   - `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
4. Start the server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Development Requirements
- Node.js installed.
- MySQL Server running.
- VS Code (Recommended editor).

## Author
Developed for [User's Project Name]
