import { useContacts } from '../context/ContactContext';

export default function Navbar() {
  const { contacts } = useContacts();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-icon">📇</span>
        <h1>ContactHub</h1>
      </div>
      <div className="navbar-stats">
        <span className="count">{contacts.length}</span> contacts
      </div>
    </nav>
  );
}
