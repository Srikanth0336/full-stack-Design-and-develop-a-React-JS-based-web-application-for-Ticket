const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'ticket_booking'
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// Get all bookings (Admin only)
app.get('/api/admin/bookings', (req, res) => {
    db.query('SELECT b.*, e.name as event_name FROM bookings b JOIN events e ON b.event_id = e.id ORDER BY b.booking_date DESC', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Add new event (Admin only)
app.post('/api/admin/events', (req, res) => {
    const { name, department, event_date, venue, price, total_tickets } = req.body;
    db.query(
        'INSERT INTO events (name, department, event_date, venue, price, total_tickets, available_tickets) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [name, department, event_date, venue, price, total_tickets, total_tickets],
        (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Event created successfully!' });
        }
    );
});

// Delete event (Admin only)
app.delete('/api/admin/events/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM events WHERE id = ?', [id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Event deleted!' });
    });
});

// Get all events
app.get('/api/events', (req, res) => {
    db.query('SELECT * FROM events', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Book tickets
app.post('/api/book', (req, res) => {
    const { event_id, name, email, department, ticket_count } = req.body;

    // Validation
    if (!name || !email || !department || !ticket_count || ticket_count <= 0) {
        return res.status(400).json({ error: 'All fields are mandatory and tickets must be positive.' });
    }

    // Check availability
    db.query('SELECT * FROM events WHERE id = ?', [event_id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ error: 'Event not found.' });

        const event = results[0];
        if (event.available_tickets < ticket_count) {
            return res.status(400).json({ error: 'Not enough tickets available.' });
        }

        const total_amount = event.price * ticket_count;

        // Transactional update
        db.beginTransaction((err) => {
            if (err) return res.status(500).json({ error: err.message });

            // Create booking
            db.query(
                'INSERT INTO bookings (event_id, user_name, email, user_department, ticket_count, total_amount) VALUES (?, ?, ?, ?, ?, ?)',
                [event_id, name, email, department, ticket_count, total_amount],
                (err, bookingResult) => {
                    if (err) {
                        return db.rollback(() => res.status(500).json({ error: err.message }));
                    }

                    // Update available tickets
                    db.query(
                        'UPDATE events SET available_tickets = available_tickets - ? WHERE id = ?',
                        [ticket_count, event_id],
                        (err) => {
                            if (err) {
                                return db.rollback(() => res.status(500).json({ error: err.message }));
                            }

                            db.commit((err) => {
                                if (err) {
                                    return db.rollback(() => res.status(500).json({ error: err.message }));
                                }
                                res.json({
                                    message: 'Booking successful!',
                                    summary: {
                                        user_name: name,
                                        event_name: event.name,
                                        ticket_count,
                                        total_amount
                                    }
                                });
                            });
                        }
                    );
                }
            );
        });
    });
});

const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => console.log(`Server running on http://localhost:${PORT}`));
