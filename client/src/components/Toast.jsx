import { useContacts } from '../context/ContactContext';

export default function Toast() {
  const { toast } = useContacts();

  if (!toast) return null;

  return (
    <div className="toast-container">
      <div className={`toast ${toast.type}`}>
        {toast.type === 'success' ? '✅' : '❌'} {toast.message}
      </div>
    </div>
  );
}
