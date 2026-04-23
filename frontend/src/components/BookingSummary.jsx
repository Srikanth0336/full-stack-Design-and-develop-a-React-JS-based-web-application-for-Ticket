import React from 'react';

const BookingSummary = ({ summary, onClose }) => {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyCenter: 'center', padding: '1rem', zIndex: 100 }}>
      <div className="glass-card" style={{ maxWidth: '450px', width: '100%', margin: '0 auto', textAlign: 'center', border: '1px solid #86efac' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#86efac' }}>Booking Confirmed!</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Your tickets have been successfully reserved.</p>
        
        <div style={{ textAlign: 'left', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Attendee:</span>
            <span style={{ fontWeight: '600' }}>{summary.user_name}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Event:</span>
            <span style={{ fontWeight: '600' }}>{summary.event_name}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Tickets:</span>
            <span style={{ fontWeight: '600' }}>{summary.ticket_count}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem', marginTop: '0.5rem' }}>
            <span style={{ fontWeight: '600' }}>Total Paid:</span>
            <span style={{ fontWeight: '700', fontSize: '1.2rem', color: 'var(--primary)' }}>₹{summary.total_amount.toFixed(2)}</span>
          </div>
        </div>

        <button 
          onClick={onClose}
          style={{ 
            width: '100%', 
            padding: '1rem', 
            borderRadius: '12px', 
            border: 'none', 
            background: 'white',
            color: '#0f172a',
            fontWeight: '700',
            fontSize: '1rem'
          }}
        >
          Book Another Event
        </button>
      </div>
    </div>
  );
};

export default BookingSummary;
