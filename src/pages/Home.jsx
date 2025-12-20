import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Home.module.css';
import '../App.css';
import SiteHeader from "../components/SiteHeader";
import SiteLogo from "../components/SiteLogo";


import logo from '../assets/logo.png';

export default function Home() {
  const navigate = useNavigate();

  // keep the selected DECK object (name + url)
  const [selected, setSelected] = useState(null);

  const decks = [
    { name: 'Social Robots', url: '/data/rulesForRobots.csv' },
    { name: 'Gen AI Tutor',  url: '/data/genAITutor.csv' },
    { name: 'AI in K-12',    url: '/data/AIPolicy.csv' },
    // …add more decks
  ];

  // Make a stable deckId from the CSV filename (e.g., genAITutor.csv -> genaitutor)
  const toDeckId = (url) =>
    url
      .split('/')
      .pop()
      .replace(/\.csv$/i, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '');

  return (
    <div className={`${styles.pageOverlay} pageWithHeader`}>
      <SiteHeader />

      <SiteLogo src={logo} alt="Technology Policy Design Toolkit" />

      {/* Main Content */}
      <div className={styles.homeContainer}>
        <h1 className={styles.title}>Select Your Technology</h1>

        <div className={styles.deckGrid}>
          {decks.map(d => (
            <button
              key={d.url}
              className={`${styles.deckButton} ${selected?.url === d.url ? styles.active : ''}`}
              onClick={() => setSelected(d)}
            >
              {d.name}
            </button>
          ))}
        </div>

        {/* Start -> Consent */}
        <button
          className={styles.startButton}
          disabled={!selected}
          onClick={() => {
            const deckId = toDeckId(selected.url);
            navigate('/consent', {
              state: {
                deckId,
                deckName: selected.name,
                csvUrl: selected.url,
              }
            });
          }}
        >
          Start
        </button>
      </div>
    </div>
  );
}