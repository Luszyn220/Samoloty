import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PlaneFilter from './components/PlaneFilter';
import PlaneSection from './components/PlaneSection';
import ComparisonTable from './components/ComparisonTable';
import FlightCalculator from './components/FlightCalculator';
import Quiz from './components/Quiz';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { PLANES_DATA, COMPARISON_ROWS, QUIZ_QUESTIONS } from './data/planesData';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [activeFilter, setActiveFilter] = useState('wszystkie');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const filteredPlanes =
    activeFilter === 'wszystkie'
      ? PLANES_DATA
      : PLANES_DATA.filter((plane) => plane.category === activeFilter);

  return (
    <>
      <Header theme={theme} onToggleTheme={handleToggleTheme} />

      <main>
        <Hero
          title="Ikony Złotej Ery Lotnictwa"
          subtitle="Przełomowe konstrukcje, które na zawsze zmieniły podróże pasażerskie w drugiej połowie XX wieku."
          ctaText="Poznaj konstrukcje"
          ctaLink="#konstrukcje"
        />

        <PlaneFilter
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        {filteredPlanes.map((plane) => (
          <PlaneSection key={plane.id} plane={plane} />
        ))}

        <ComparisonTable rows={COMPARISON_ROWS} />

        <FlightCalculator />

        <Quiz questions={QUIZ_QUESTIONS} />

        <ContactForm />
      </main>

      <Footer year={2026} brand="Samoloty" />
    </>
  );
}