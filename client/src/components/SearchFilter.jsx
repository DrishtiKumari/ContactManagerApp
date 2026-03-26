import { useContacts } from '../context/ContactContext';

export default function SearchFilter() {
  const { filterContacts, clearFilter, contacts } = useContacts();

  const handleChange = (e) => {
    if (e.target.value !== '') {
      filterContacts(e.target.value);
    } else {
      clearFilter();
    }
  };

  if (contacts.length === 0) return null;

  return (
    <div className="search-wrapper">
      <div className="search-input-container">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search contacts..."
          onChange={handleChange}
        />
      </div>
    </div>
  );
}
