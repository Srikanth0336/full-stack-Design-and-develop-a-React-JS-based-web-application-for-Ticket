import React, { useState, useEffect } from 'react';

const AdminPortal = () => {
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('bookings'); // 'bookings' or 'add-event'
  const [newEvent, setNewEvent] = useState({
    name: '',
    department: '',
    event_date: '',
    venue: '',
    price: '',
    total_tickets: ''
  });

  useEffect(() => {
    if (activeTab === 'bookings') fetchBookings();
  }, [activeTab]);

  const fetchBookings = async () => {
    const res = await fetch('http://127.0.0.1:5000/api/admin/bookings');
    const data = await res.json();
    setBookings(data);
  };

  const handleAddEvent = async (e) => {
    e.preventDefault();
    const res = await fetch('http://127.0.0.1:5000/api/admin/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newEvent)
    });
    if (res.ok) {
      alert('Event Created!');
      setActiveTab('bookings');
      setNewEvent({ name: '', department: '', event_date: '', venue: '', price: '', total_tickets: '' });
    }
  };

  return (
    <div className="glass-card" style={{ marginTop: '2rem' }}>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
        <button 
          onClick={() => setActiveTab('bookings')}
          style={{ background: activeTab === 'bookings' ? 'var(--primary)' : 'transparent', border: '1px solid var(--primary)', padding: '0.5rem 1rem', borderRadius: '8px', color: 'white' }}
        >
          View Bookings
        </button>
        <button 
          onClick={() => setActiveTab('add-event')}
          style={{ background: activeTab === 'add-event' ? 'var(--primary)' : 'transparent', border: '1px solid var(--primary)', padding: '0.5rem 1rem', borderRadius: '8px', color: 'white' }}
        >
          Add New Event
        </button>
      </div>

      {activeTab === 'bookings' ? (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-primary)' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--glass-border)' }}>
                <th style={{ padding: '1rem' }}>S.No</th>
                <th style={{ padding: '1rem' }}>Attendee</th>
                <th style={{ padding: '1rem' }}>Event</th>
                <th style={{ padding: '1rem' }}>Tickets</th>
                <th style={{ padding: '1rem' }}>Total Paid</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b, idx) => (
                <tr key={b.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem' }}>{idx + 1}</td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ fontWeight: '600' }}>{b.user_name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{b.email}</div>
                  </td>
                  <td style={{ padding: '1rem' }}>{b.event_name}</td>
                  <td style={{ padding: '1rem' }}>{b.ticket_count}</td>
                  <td style={{ padding: '1rem', color: 'var(--primary)', fontWeight: '700' }}>₹{b.total_amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <form onSubmit={handleAddEvent} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '500px' }}>
          <h3>Create Event</h3>
          <input placeholder="Event Name" type="text" value={newEvent.name} onChange={e => setNewEvent({...newEvent, name: e.target.value})} required />
          <input placeholder="Department" type="text" value={newEvent.department} onChange={e => setNewEvent({...newEvent, department: e.target.value})} required />
          <input placeholder="Date & Time" type="datetime-local" value={newEvent.event_date} onChange={e => setNewEvent({...newEvent, event_date: e.target.value})} required />
          <input placeholder="Venue" type="text" value={newEvent.venue} onChange={e => setNewEvent({...newEvent, venue: e.target.value})} required />
          <input placeholder="Price per Ticket" type="number" value={newEvent.price} onChange={e => setNewEvent({...newEvent, price: e.target.value})} required />
          <input placeholder="Total Available Tickets" type="number" value={newEvent.total_tickets} onChange={e => setNewEvent({...newEvent, total_tickets: e.target.value})} required />
          <button type="submit" style={{ padding: '1rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '700' }}>Create Event</button>
        </form>
      )}
    </div>
  );
};

export default AdminPortal;
