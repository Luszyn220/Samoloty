export const PLANES_DATA = [
  {
    id: 'concorde',
    title: 'Aérospatiale / BAC Concorde',
    category: 'naddzwiekowy',
    description:
      'Naddźwiękowy samolot pasażerski, który wszedł do regularnej służby w 1976 roku. Rozwijał prędkość przelotową przekraczającą dwukrotną prędkość dźwięku (ponad Mach 2), co pozwalało pokonać trasę z Londynu do Nowego Jorku w niecałe 3,5 godziny.',
    specs: [
      { label: 'Prędkość maksymalna', value: '2 179 km/h (Mach 2.04)' },
      { label: 'Zasięg operacyjny', value: '7 222 km' },
      { label: 'Pojemność', value: '92–128 pasażerów' },
      { label: 'Pierwszy lot', value: '2 marca 1969 r.' },
    ],
    image: 'images/concorde.jpg',
    imageAlt: 'Concorde w locie',
    reverse: false,
    altBg: false,
  },
  {
    id: 'dc10',
    title: 'McDonnell Douglas DC-10',
    category: 'szerokokadlubowy',
    description:
      'Amerykański szerokokadłubowy samolot pasażerski średniego i dalekiego zasięgu. Jego najbardziej rozpoznawalnym elementem konstrukcyjnym jest trzeci silnik turbowentylatorowy osadzony centralnie w podstawie statecznika pionowego.',
    specs: [
      { label: 'Prędkość przelotowa', value: '908 km/h' },
      { label: 'Zasięg operacyjny', value: 'do 9 600 km' },
      { label: 'Pojemność', value: '250–380 pasażerów' },
      { label: 'Pierwszy lot', value: '29 sierpnia 1970 r.' },
    ],
    image: 'images/dc10.jpg',
    imageAlt: 'DC-10 na płycie lotniska',
    reverse: true,
    altBg: true,
  },
];

export const COMPARISON_ROWS = [
  {
    parameter: 'Układ napędowy',
    concorde: '4 silniki turboodrzutowe Rolls-Royce/Snecma Olympus 593',
    dc10: '3 silniki turbowentylatorowe General Electric CF6',
  },
  {
    parameter: 'Przeznaczenie',
    concorde: 'Naddźwiękowy transport luksusowy',
    dc10: 'Masowy transport pasażerski i cargo',
  },
  {
    parameter: 'Maksymalny pułap',
    concorde: '18 300 m',
    dc10: '12 800 m',
  },
  {
    parameter: 'Typ skrzydła',
    concorde: 'Skrzydło trójkątne (delta ogiwalna)',
    dc10: 'Klasyczne skrzydło skośne',
  },
];

export const QUIZ_QUESTIONS = [
  {
    question: 'Z jaką prędkością przelotową latał Concorde?',
    options: ['Mach 1.15', 'Mach 2.04', 'Mach 3.0', '880 km/h'],
    correct: 1,
  },
  {
    question: 'Gdzie zamontowano trzeci silnik w samolocie DC-10?',
    options: [
      'W ogonie (u podstawy statecznika)',
      'Wewnątrz kadłuba z tyłu',
      'W części dziobowej',
      'Na pylonie nad skrzydłem',
    ],
    correct: 0,
  },
  {
    question: "W którym roku odbył się pierwszy lot Concorde'a?",
    options: ['1962', '1969', '1976', '1980'],
    correct: 1,
  },
];