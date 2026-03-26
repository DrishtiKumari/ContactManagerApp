import { ContactProvider } from './context/ContactContext';
import Navbar from './components/Navbar';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import SearchFilter from './components/SearchFilter';
import Toast from './components/Toast';
import './App.css';

function App() {
  return (
    <ContactProvider>
      <div className="app">
        <Navbar />
        <div className="app-grid">
          <div>
            <ContactForm />
          </div>
          <div>
            <SearchFilter />
            <ContactList />
          </div>
        </div>
        <Toast />
      </div>
    </ContactProvider>
  );
}

export default App;
