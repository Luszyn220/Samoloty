import { useState } from 'react';

const PRESET_ROUTES = [
  { name: 'Londyn – Nowy Jork', distance: 5570 },
  { name: 'Paryż – Nowy Jork', distance: 5835 },
  { name: 'Warszawa – Nowy Jork', distance: 6850 },
  { name: 'Londyn – Singapur', distance: 10840 },
];

function formatFlightTime(distanceKm, speedKmh) {
  const totalMinutes = Math.round((distanceKm / speedKmh) * 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours} godz. ${minutes} min`;
}

export default function FlightCalculator() {
  const [distance, setDistance] = useState(5570);
  const [selectedRoute, setSelectedRoute] = useState('Londyn – Nowy Jork');

  const concordeSpeed = 2150;
  const dc10Speed = 908;

  const validDistance = Number(distance) > 0 ? Number(distance) : 0;
  const savedMinutes =
    validDistance > 0
      ? Math.round((validDistance / dc10Speed) * 60) -
        Math.round((validDistance / concordeSpeed) * 60)
      : 0;
  const savedHours = Math.floor(savedMinutes / 60);
  const savedRestMinutes = savedMinutes % 60;

  const handlePresetClick = (route) => {
    setSelectedRoute(route.name);
    setDistance(route.distance);
  };

  const handleInputChange = (e) => {
    setSelectedRoute('Własna trasa');
    setDistance(e.target.value);
  };

  return (
    <section id="kalkulator" className="section bg-alt">
      <div className="container">
        <h2>Kalkulator czasu przelotu</h2>
        <div className="calc-box">
          <p className="calc-subtitle">
            Wybierz popularną trasę transatlantycką lub wpisz własny dystans, aby porównać czas podróży.
          </p>

          <div className="calc-presets">
            {PRESET_ROUTES.map((route) => (
              <button
                key={route.name}
                type="button"
                className={`filter-btn ${selectedRoute === route.name ? 'active' : ''}`}
                onClick={() => handlePresetClick(route)}
              >
                {route.name} ({route.distance} km)
              </button>
            ))}
          </div>

          <div className="calc-input-group">
            <label htmlFor="distanceInput">Dystans trasy (km):</label>
            <input
              id="distanceInput"
              type="number"
              min="100"
              max="20000"
              value={distance}
              onChange={handleInputChange}
            />
          </div>

          {validDistance > 0 ? (
            <>
              <div className="calc-results">
                <div className="calc-card">
                  <span className="calc-badge">Naddźwiękowy (~2 150 km/h)</span>
                  <h3>BAC Concorde</h3>
                  <div className="calc-time">{formatFlightTime(validDistance, concordeSpeed)}</div>
                  {validDistance > 7222 && (
                    <p className="calc-note">* Wymaga międzylądowania (zasięg maks. 7 222 km)</p>
                  )}
                </div>

                <div className="calc-card">
                  <span className="calc-badge">Szerokokadłubowy (~908 km/h)</span>
                  <h3>McDonnell Douglas DC-10</h3>
                  <div className="calc-time">{formatFlightTime(validDistance, dc10Speed)}</div>
                  {validDistance > 9600 && (
                    <p className="calc-note">* Wymaga międzylądowania (zasięg maks. 9 600 km)</p>
                  )}
                </div>
              </div>

              <div className="calc-summary">
                Oszczędność czasu na pokładzie Concorde&apos;a:{' '}
                <strong>
                  {savedHours} godz. {savedRestMinutes} min
                </strong>
              </div>
            </>
          ) : (
            <p className="calc-summary">Wpisz dystans większy niż 0 km, aby obliczyć czas lotu.</p>
          )}
        </div>
      </div>
    </section>
  );
}