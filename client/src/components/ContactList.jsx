import { useEffect } from 'react';
import { useContacts } from '../context/ContactContext';
import ContactItem from './ContactItem';

export default function ContactList() {
  const { contacts, filtered, loading } = useContacts();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  const list = filtered ? filtered : contacts;

  if (list.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📇</div>
        <h3>{filtered ? 'No matches found' : 'No contacts yet'}</h3>
        <p>{filtered ? 'Try different search' : 'Add your first contact using the form'}</p>
      </div>
    );
  }

  return (
    <div className="contact-list">
      {list.map((contact) => (
        <ContactItem key={contact._id} contact={contact} />
      ))}
    </div>
  );
}
