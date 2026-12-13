# Samoloty: Concorde & DC-10

Strona internetowa porównująca dwa znane samoloty pasażerskie z drugiej połowy XX wieku: naddźwiękowego Concorde'a oraz szerokokadłubowego McDonnell Douglas DC-10. Projekt jest rozwinięciem wcześniejszej strony statycznej – całość została przepisana na React z użyciem Vite i skonfigurowana tak, aby automatycznie publikować się na GitHub Pages przez GitHub Actions.

## Linki

Repozytorium GitHub: https://github.com/Luszyn220/Samoloty
Opublikowana strona: https://Luszyn220.github.io/Samoloty/

## Wykorzystane technologie

- React (JSX, useState, useEffect, props)
- Vite
- JavaScript (ES6+)
- HTML5 i CSS3 (Flexbox, CSS Grid)
- GitHub Actions i GitHub Pages

## Co znajduje się na stronie

- Podział aplikacji na osobne komponenty: Header, Hero, PlaneFilter, PlaneSection, ComparisonTable, FlightCalculator, Quiz, ContactForm oraz Footer.
- Filtrowanie samolotów według kategorii (wszystkie, naddźwiękowe, szerokokadłubowe).
- Kalkulator czasu przelotu pozwalający wybrać gotową trasę albo wpisać własny dystans w kilometrach i porównać czas lotu Concorde'a oraz DC-10.
- Przełącznik trybu jasnego i ciemnego z zapisem wyboru w przeglądarce.
- Tabela porównawcza parametrów technicznych dopasowana do telefonów.
- Krótki quiz z wynikiem na końcu oraz formularz kontaktowy z walidacją.

## Uruchomienie lokalne

1. git clone https://github.com/Luszyn220/Samoloty.git

2. cd Samoloty

3.npm install

4.  npm run dev