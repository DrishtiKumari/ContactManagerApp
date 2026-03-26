import { useState, useEffect } from 'react';
import { useContacts } from '../context/ContactContext';

export default function ContactForm() {
  const { addContact, updateContact, current, setCurrent } = useContacts();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState('personal');

  useEffect(() => {
    if (current) {
      setName(current.name);
      setEmail(current.email || '');
      setPhone(current.phone);
      setType(current.type);
    } else {
      clearForm();
    }
  }, [current]);

  const clearForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setType('personal');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('Please enter name and phone');
      return;
    }

    const contactData = { name, email, phone, type };

    if (current) {
      updateContact({ ...contactData, _id: current._id });
    } else {
      addContact(contactData);
    }
    clearForm();
  };

  return (
    <div className="contact-form-card">
      <h2 className="form-title">
        {current ? '✏️ Edit Contact' : '+ New Contact'}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            className="form-input"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            className="form-input"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input
            type="text"
            className="form-input"
            placeholder="+1 (234) 567-890"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Type</label>
          <div className="type-toggle">
            <button
              type="button"
              className={`type-btn ${type === 'personal' ? 'active' : ''}`}
              onClick={() => setType('personal')}
            >
              👤 Personal
            </button>
            <button
              type="button"
              className={`type-btn ${type === 'professional' ? 'active' : ''}`}
              onClick={() => setType('professional')}
            >
              💼 Professional
            </button>
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-submit">
            {current ? '✏️ Update Contact' : '+ Add Contact'}
          </button>
          {current && (
            <button type="button" className="btn-clear" onClick={() => { setCurrent(null); clearForm(); }}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
