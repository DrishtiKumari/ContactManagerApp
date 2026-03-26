import { createContext, useState, useContext, useEffect } from 'react';

const ContactContext = createContext();

// helper to get contacts from localStorage
function getStoredContacts() {
  const data = localStorage.getItem('contacts');
  return data ? JSON.parse(data) : [];
}

// helper to save contacts to localStorage
function saveContacts(contacts) {
  localStorage.setItem('contacts', JSON.stringify(contacts));
}

export function ContactProvider({ children }) {
  const [contacts, setContacts] = useState([]);
  const [current, setCurrent] = useState(null);
  const [filtered, setFiltered] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  // load contacts from localStorage on first render
  useEffect(() => {
    const stored = getStoredContacts();
    setContacts(stored);
    setLoading(false);
  }, []);

  // add contact
  const addContact = (contact) => {
    const newContact = {
      ...contact,
      _id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const updated = [newContact, ...contacts];
    setContacts(updated);
    saveContacts(updated);
    showToast('Contact added!', 'success');
  };

  // delete contact
  const deleteContact = (id) => {
    const updated = contacts.filter((c) => c._id !== id);
    setContacts(updated);
    saveContacts(updated);
    if (current && current._id === id) setCurrent(null);
    showToast('Contact deleted', 'success');
  };

  // update contact
  const updateContact = (contact) => {
    const updated = contacts.map((c) => (c._id === contact._id ? contact : c));
    setContacts(updated);
    saveContacts(updated);
    setCurrent(null);
    showToast('Contact updated!', 'success');
  };

  // filter contacts
  const filterContacts = (text) => {
    const regex = new RegExp(text, 'gi');
    setFiltered(
      contacts.filter(
        (c) => c.name.match(regex) || c.email?.match(regex) || c.phone.match(regex)
      )
    );
  };

  // clear filter
  const clearFilter = () => setFiltered(null);

  // show toast
  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <ContactContext.Provider
      value={{
        contacts,
        current,
        filtered,
        loading,
        toast,
        addContact,
        deleteContact,
        updateContact,
        setCurrent,
        filterContacts,
        clearFilter,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}

export function useContacts() {
  return useContext(ContactContext);
}

export default ContactContext;
