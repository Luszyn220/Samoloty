import { useState } from 'react';

export default function Quiz({ questions }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];

  const handleAnswer = (index) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    if (index === currentQuestion.correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section id="quiz" className="section bg-alt">
      <div className="container">
        <h2>Quiz wiedzy o lotnictwie</h2>
        <div className="quiz-box">
          {!finished ? (
            <>
              <div className="quiz-question">
                {currentIndex + 1}. {currentQuestion.question}
              </div>
              <div className="quiz-options">
                {currentQuestion.options.map((option, idx) => {
                  let btnClass = 'quiz-opt-btn';
                  if (selectedOption !== null) {
                    if (idx === currentQuestion.correct) {
                      btnClass += ' correct';
                    } else if (idx === selectedOption) {
                      btnClass += ' incorrect';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      className={btnClass}
                      disabled={selectedOption !== null}
                      onClick={() => handleAnswer(idx)}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {selectedOption !== null && (
                <button type="button" onClick={handleNext} className="btn btn-secondary">
                  {currentIndex + 1 < questions.length ? 'Następne pytanie' : 'Pokaż wynik'}
                </button>
              )}
            </>
          ) : (
            <>
              <div className="quiz-question">Quiz ukończony!</div>
              <div className="quiz-result">
                Twój wynik: {score} z {questions.length} punktów.
              </div>
              <button type="button" onClick={handleRestart} className="btn btn-secondary">
                Rozwiąż ponownie
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}