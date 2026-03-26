import { useContacts } from '../context/ContactContext';

export default function ContactItem({ contact }) {
  const { deleteContact, setCurrent } = useContacts();
  const { _id, name, email, phone, type } = contact;

  // get initials from name
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="contact-item">
      <div className="contact-avatar">{initials}</div>
      <div className="contact-info">
        <div className="contact-name-row">
          <span className="contact-name">{name}</span>
          <span className={`contact-badge ${type}`}>{type}</span>
        </div>
        <div className="contact-details">
          {email && (
            <span className="contact-detail">📧 {email}</span>
          )}
          <span className="contact-detail">📱 {phone}</span>
        </div>
      </div>
      <div className="contact-actions">
        <button className="btn-action edit" onClick={() => setCurrent(contact)} title="Edit">
          ✏️
        </button>
        <button className="btn-action delete" onClick={() => deleteContact(_id)} title="Delete">
          🗑️
        </button>
      </div>
    </div>
  );
}
