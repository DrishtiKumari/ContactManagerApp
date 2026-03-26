# Contact Manager App — MERN Stack Project

A simple Contact Management application built with React. Data is stored in the browser using localStorage.

## Features

- Add contacts with name, email, phone, and type
- Edit and delete contacts
- Search contacts in real-time
- Data persists in browser localStorage

## Tech Stack

- React 18
- Vite
- localStorage for data storage
- Vanilla CSS

## How to Run

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Project Structure

```
Contact_mern/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ContactForm.jsx
│   │   │   ├── ContactList.jsx
│   │   │   ├── ContactItem.jsx
│   │   │   ├── SearchFilter.jsx
│   │   │   └── Toast.jsx
│   │   ├── context/
│   │   │   └── ContactContext.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```
