import React from 'react';
import ClubList from './components/ClubList';
import Events from './components/Events';
import Chatbot from './components/Chatbot';
import './styles.css';

function App(){
  return (
    <div className="app">
      <header className="hero">
        <div className="container">
          <div className="brand">Your College • Clubs</div>
          <h1>Discover • Join • Lead</h1>
          <p className="subtitle">10 active clubs • Upcoming events • Instant registrations • Built-in AI help</p>
        </div>
      </header>
      <main className="container">
        <ClubList />
        <Events />
      </main>
      <section className="container registration">
        <h2>Club & Event Registration</h2>
        <p>Replace the iframe URL with your Google Form embed link.</p>
        <div className="iframe-wrap">
          <iframe id="gform" src="GOOGLE_FORM_EMBED_URL" width="100%" height="600" title="Registration Form"></iframe>
        </div>
      </section>
      <footer className="footer">© 2025 Your College. All rights reserved.</footer>
      <Chatbot />
    </div>
  );
}

export default App;
