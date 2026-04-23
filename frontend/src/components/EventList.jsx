import React from 'react';

const EventList = ({ events, onSelect }) => {
  return (
    <div className="event-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
      {events.map((event) => (
        <div key={event.id} className="glass-card event-card" style={{ transition: 'transform 0.3s' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              {event.department}
            </span>
            <h3 style={{ fontSize: '1.5rem', marginTop: '0.25rem' }}>{event.name}</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>📅</span> {new Date(event.event_date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>📍</span> {event.venue}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>🎫</span> ₹{event.price} per ticket
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: event.available_tickets < 10 ? '#fca5a5' : '#86efac' }}>
              <span>🔥</span> {event.available_tickets} tickets left
            </div>
          </div>

          <button 
            onClick={() => onSelect(event)}
            disabled={event.available_tickets <= 0}
            style={{ 
              width: '100%', 
              padding: '1rem', 
              borderRadius: '12px', 
              border: 'none', 
              background: event.available_tickets > 0 ? 'var(--primary)' : '#334155',
              color: 'white',
              fontWeight: '600',
              fontSize: '1rem'
            }}
          >
            {event.available_tickets > 0 ? 'Book Tickets Now' : 'Sold Out'}
          </button>
        </div>
      ))}
    </div>
  );
};

export default EventList;
