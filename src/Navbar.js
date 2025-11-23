import React from 'react';

const Navbar = ({ currentSection, setCurrentSection }) => {
  const items = ['home', 'about', 'skills', 'projects'];

  return (
    <nav style={styles.nav}>
      <ul style={styles.ul}>
        {items.map((item) => (
          <li
            key={item}
            style={{
              ...styles.li,
              borderBottom: currentSection === item ? '2px solid #61dafb' : 'none',
            }}
            onClick={() => setCurrentSection(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </li>
        ))}
      </ul>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: '#282c34',
    padding: '1rem',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  ul: {
    listStyle: 'none',
    display: 'flex',
    justifyContent: 'center',
    margin: 0,
    padding: 0,
  },
  li: {
    color: '#61dafb',
    margin: '0 1.5rem',
    cursor: 'pointer',
    fontWeight: 'bold',
    userSelect: 'none',
  },
};

export default Navbar;
