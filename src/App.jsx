import React, { useState } from "react";
import "./App.css";

function App() {

  const questions = [
    {
      sentence: "The sun rises in the",
      options: ["East", "West", "North"],
      answer: "East",
    },
    {
      sentence: "2 + 2 =",
      options: ["3", "4", "5"],
      answer: "4",
    },
    {
      sentence: "Apple is a",
      options: ["Fruit", "Animal", "Vehicle"],
      answer: "Fruit",
    },
  ];

  const [answers, setAnswers] = useState({});

const correctSound = new Audio("/audios/right.mp3");

const wrongSound = new Audio("/audios/wrong.mp3");
  const handleOptionClick = (questionIndex, option) => {

    const isCorrect =
      option === questions[questionIndex].answer;

    setAnswers({
      ...answers,
      [questionIndex]: {
        selected: option,
        correct: isCorrect,
      },
    });

    if (isCorrect) {
      correctSound.play();
    } else {
      wrongSound.play();
    }
  };

  return (
    <div className="container">

      <div className="card">

        <h1>Kids Assessment</h1>

        {questions.map((q, index) => (

          <div className="question-block" key={index}>

            <h3>
              Q{index + 1}. {q.sentence}{" "}

              <span
                className={`blank 
                ${answers[index]?.correct
                    ? "correct-blank"
                    : answers[index] &&
                      !answers[index]?.correct
                      ? "wrong-blank"
                      : ""
                  }`}
              >
                {answers[index]?.selected || "____"}
              </span>

            </h3>

            <div className="options">

              {q.options.map((option, i) => (

                <button
                  key={i}
                  className="option-btn"
                  onClick={() =>
                    handleOptionClick(index, option)
                  }
                >

                  <span
                    className={`bullet
    ${answers[index]?.selected === option
                        ? answers[index]?.correct
                          ? "green"
                          : "red"
                        : ""
                      }
  `}
                  ></span>

                  {option}

                </button>

              ))}

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;