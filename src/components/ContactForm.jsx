import { useState } from 'react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (name.trim().length < 3) {
      newErrors.name = 'Imię i nazwisko musi mieć co najmniej 3 znaki.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      newErrors.email = 'Wpisz poprawny adres e-mail.';
    }

    if (message.trim().length < 10) {
      newErrors.message = 'Wiadomość musi zawierać przynajmniej 10 znaków.';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } else {
      setSubmitted(false);
    }
  };

  return (
    <section id="kontakt" className="section">
      <div className="container">
        <h2>Formularz kontaktowy</h2>
        <form onSubmit={handleSubmit} className="contact-form" noValidate>
          <div className="form-group">
            <label htmlFor="nameInput">Imię i nazwisko</label>
            <input
              type="text"
              id="nameInput"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Wpisz imię i nazwisko"
            />
            <span className="error-msg">{errors.name || ''}</span>
          </div>
          <div className="form-group">
            <label htmlFor="emailInput">Adres e-mail</label>
            <input
              type="email"
              id="emailInput"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="adres@domena.pl"
            />
            <span className="error-msg">{errors.email || ''}</span>
          </div>
          <div className="form-group">
            <label htmlFor="msgInput">Wiadomość</label>
            <textarea
              id="msgInput"
              rows="4"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Wpisz treść wiadomości..."
            />
            <span className="error-msg">{errors.message || ''}</span>
          </div>
          <button type="submit" className="btn">
            Wyślij wiadomość
          </button>
          {submitted && (
            <div className="form-status">
              Dziękujemy! Wiadomość została pomyślnie wysłana.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}