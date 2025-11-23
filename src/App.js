import React, { useState } from 'react';
import './App.css';
import Navbar from './Navbar';
import profilePic from './MigsDP.jpg'

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const buttonStyle = {
  display: 'inline-block',
  marginTop: '0.5rem',
  padding: '0.5rem 1rem',
  backgroundColor: '#61dafb',
  color: '#282c34',
  border: 'none',
  borderRadius: '4px',
  textDecoration: 'none',
  fontWeight: 'bold',
  cursor: 'pointer',
};


  return (
    <div className="App">
      <Navbar currentSection={currentSection} setCurrentSection={setCurrentSection} />

      {currentSection === 'home' && (
        <header className="App-header">
          <img src={profilePic} alt="Your Name" style={{ width: '250px', borderRadius: '10%', marginBottom: '2rem' }} />
          <h1>Primo Victor Miguel P. Llenasas</h1>
          <h2>3CS-A</h2>
          <p>Computer Science Student at Pamantasan ng Cabuyao</p>
          <p>Address: Banay-Banay Cabuyao Laguna</p>
          <p>Hobbies: Playing Guitar, Singing and games</p>
          <p>Email: iggyllenasas@gmail.com | GitHub: MiguelLlenasas</p>
        </header>
      )}

      {currentSection === 'about' && (
  <main>
    <section style={{ display: 'flex', alignItems: 'center', gap: '5rem' }}>
      <img
        src={profilePic}
        alt="Your Name"
        style={{ width: '350px', borderRadius: '10%' }}
      />
      <p style={{ flex: 1 }}>
        Hello! I'm Miguel, a Computer Science student at Pamantasan ng Cabuyao in Banay-Banay, Cabuyao Laguna.
        I have a passion for programming, with a particular focus on Java, which is where my main skills lie.
        In addition to Java, I have also started learning and developing basic skills in HTML, CSS, and JavaScript to expand my web development knowledge.
        I am eager to continue improving my abilities and applying what I’ve learned in real projects.
      </p>
    </section>
  </main>
)}


      {currentSection === 'skills' && (
        <main>
          <section>
            <h2>Skills</h2>
            <ul>
              <li>Java</li>
              <li>React & JavaScript</li>
              <li>Python (Basic)</li>
              <li>HTML, CSS, Responsive Design</li>
            </ul>
          </section>
        </main>
      )}

      {currentSection === 'projects' && (
  <main>
    <section>
      <h2>Projects</h2>
      <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
        <li style={{ marginBottom: '1rem' }}>
          <strong>Ecommerce</strong> - Simple HTML CSS Project
          <br />
          <a 
            href="https://miguelllenasas.github.io/Ecommerce/" 
            target="_blank" 
            rel="noopener noreferrer"
            style={buttonStyle}
          >
            View on GitHub
          </a>
        </li>
        <li style={{ marginBottom: '1rem' }}>
          <strong>Portfolio</strong> - Simple HTML CSS Project  
          <br />
          <a 
            href="https://miguelllenasas.github.io/portfolio/index.html" 
            target="_blank" 
            rel="noopener noreferrer"
            style={buttonStyle}
          >
            View on GitHub
          </a>
        </li>
      </ul>
    </section>
  </main>
)}

    </div>
  );
}

export default App;
