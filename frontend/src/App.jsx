import React, { useState, useEffect } from 'react';
import EventList from './components/EventList';
import BookingForm from './components/BookingForm';
import BookingSummary from './components/BookingSummary';
import AdminPortal from './components/AdminPortal';
import './App.css';

function App() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingResult, setBookingResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch('http://127.0.0.1:5000/api/events');
      const data = await response.json();
      setEvents(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching events:', error);
      setLoading(false);
    }
  };

  const handleBook = async (bookingData) => {
    try {
      const response = await fetch('http://127.0.0.1:5000/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...bookingData, event_id: selectedEvent.id }),
      });
      
      const result = await response.json();
      
      if (response.ok) {
        setBookingResult(result.summary);
        fetchEvents(); // Update available tickets
        setSelectedEvent(null);
      } else {
        alert(result.error || 'Booking failed');
      }
    } catch (error) {
      alert('Connection error. Is the backend running?');
    }
  };

  return (
    <div className="app-container">
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '700', background: 'linear-gradient(to right, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          EventSync Ticket Portal
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Secure your spot at the most exclusive events on campus.</p>
        <button 
          onClick={() => { setIsAdmin(!isAdmin); setBookingResult(null); setSelectedEvent(null); }}
          style={{ marginTop: '1.5rem', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)', color: 'white', padding: '0.5rem 1.5rem', borderRadius: '50px', fontSize: '0.8rem' }}
        >
          {isAdmin ? 'Switch to Student View' : '⚙️ Admin Portal'}
        </button>
      </header>

      {loading ? (
        <div style={{ textAlign: 'center' }}>Loading events...</div>
      ) : isAdmin ? (
        <AdminPortal />
      ) : (
        <div className="main-content">
          {!selectedEvent && !bookingResult && (
            <EventList events={events} onSelect={setSelectedEvent} />
          )}

          {selectedEvent && (
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
              <button 
                onClick={() => setSelectedEvent(null)}
                style={{ background: 'none', border: 'none', color: 'var(--primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              >
                ← Back to Events
              </button>
              <BookingForm event={selectedEvent} onBook={handleBook} />
            </div>
          )}

          {bookingResult && (
            <BookingSummary summary={bookingResult} onClose={() => setBookingResult(null)} />
          )}
        </div>
      )}
    </div>
  );
}

export default App;
