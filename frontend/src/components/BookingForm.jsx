import React, { useState } from 'react';

const BookingForm = ({ event, onBook }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    ticket_count: 1
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email format is invalid';
    }
    if (!formData.department.trim()) newErrors.department = 'Department is required';
    if (!formData.ticket_count || formData.ticket_count <= 0) {
      newErrors.ticket_count = 'Tickets must be at least 1';
    } else if (formData.ticket_count > event.available_tickets) {
      newErrors.ticket_count = `Only ${event.available_tickets} tickets available`;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onBook(formData);
    }
  };

  return (
    <div className="glass-card">
      <h2 style={{ marginBottom: '0.5rem' }}>Book Ticket</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Event: {event.name}</p>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Full Name</label>
          <input 
            type="text" 
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Email Address</label>
          <input 
            type="email" 
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          {errors.email && <span className="error-msg">{errors.email}</span>}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Your Department</label>
          <input 
            type="text" 
            placeholder="e.g. Science"
            value={formData.department}
            onChange={(e) => setFormData({...formData, department: e.target.value})}
          />
          {errors.department && <span className="error-msg">{errors.department}</span>}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Number of Tickets</label>
          <input 
            type="number" 
            min="1"
            value={formData.ticket_count}
            onChange={(e) => setFormData({...formData, ticket_count: parseInt(e.target.value) || 0})}
          />
          {errors.ticket_count && <span className="error-msg">{errors.ticket_count}</span>}
          <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Total Price: ₹{(formData.ticket_count * event.price).toFixed(2)}
          </div>
        </div>

        <button 
          type="submit"
          style={{ 
            marginTop: '1rem',
            padding: '1.2rem', 
            borderRadius: '12px', 
            border: 'none', 
            background: 'linear-gradient(to right, #6366f1, #a855f7)',
            color: 'white',
            fontWeight: '700',
            fontSize: '1.1rem',
            boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.4)'
          }}
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
