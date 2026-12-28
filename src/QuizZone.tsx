
import { useState } from "react";
import "./QuizZone.css";
import UploadMaterial from "./UploadMaterial";

interface QuizZoneProps {
  materialText: string;
  onTextExtracted: (text: string) => void;
}

export default function QuizZone({
  materialText,
  onTextExtracted,
}: QuizZoneProps) {
  const [subject, setSubject] = useState("Python");
  const [difficulty, setDifficulty] = useState("Medium");
  const [questionCount, setQuestionCount] = useState("10");
  const [questionType, setQuestionType] = useState("Mixed");
  const [notice, setNotice] = useState("");

  function handleGenerate() {
    if (!subject) {
      setNotice("Please select a subject first.");
      return;
    }

    if (!materialText.trim()) {
      setNotice("Please upload your study material first.");
      return;
    }

    setNotice(
      "Your material is ready. The AI generation service is not connected yet. Connect an AI backend to generate real questions from this material."
    );
  }

  return (
    <div className="quiz-workspace">
      <div className="quiz-welcome">
        <div>
          <span className="quiz-kicker">YOUR PERSONAL PRACTICE SPACE</span>
          <h2>Turn your notes into a challenge.</h2>
          <p>
            Select a subject, upload your material and prepare a quiz
            around what you are studying.
          </p>
        </div>
        <div className="quiz-welcome-icon">🧠</div>
      </div>

      <div className="quiz-setup-grid">
        <section className="quiz-setup-card">
          <div className="setup-heading">
            <span className="setup-number">01</span>
            <div>
              <h3>Select your subject</h3>
              <p>What are you preparing for?</p>
            </div>
          </div>

          <label className="quiz-label" htmlFor="quiz-subject">
            Subject
          </label>
          <select
            id="quiz-subject"
            className="quiz-select"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
          >
            <option>Python</option>
            <option>Mathematics</option>
            <option>Science</option>
            <option>English</option>
            <option>Computer Science</option>
            <option>Physics</option>
            <option>Chemistry</option>
            <option>Biology</option>
            <option>History</option>
            <option>Geography</option>
            <option>Other</option>
          </select>

          <div className="setup-heading second-heading">
            <span className="setup-number">02</span>
            <div>
              <h3>Add your study material</h3>
              <p>Use your own notes as the quiz source.</p>
            </div>
          </div>

          <UploadMaterial onTextExtracted={onTextExtracted} />

          <div className={materialText ? "material-status ready" : "material-status"}>
            <span>{materialText ? "✓" : "○"}</span>
            <div>
              <strong>
                {materialText ? "Material added" : "No material added yet"}
              </strong>
              <p>
                {materialText
                  ? `${materialText.length.toLocaleString()} characters extracted`
                  : "Upload a PDF, DOCX, TXT or MD file above."}
              </p>
            </div>
          </div>

          {materialText && (
            <details className="material-preview">
              <summary>Preview extracted content</summary>
              <p>{materialText.slice(0, 1200)}</p>
            </details>
          )}
        </section>

        <section className="quiz-setup-card">
          <div className="setup-heading">
            <span className="setup-number">03</span>
            <div>
              <h3>Customize your quiz</h3>
              <p>Choose how you want to be tested.</p>
            </div>
          </div>

          <label className="quiz-label" htmlFor="quiz-difficulty">
            Difficulty level
          </label>
          <select
            id="quiz-difficulty"
            className="quiz-select"
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value)}
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

          <label className="quiz-label" htmlFor="quiz-count">
            Number of questions
          </label>
          <select
            id="quiz-count"
            className="quiz-select"
            value={questionCount}
            onChange={(event) => setQuestionCount(event.target.value)}
          >
            <option value="5">5 Questions</option>
            <option value="10">10 Questions</option>
            <option value="20">20 Questions</option>
            <option value="30">30 Questions</option>
          </select>

          <label className="quiz-label" htmlFor="quiz-type">
            Question type
          </label>
          <select
            id="quiz-type"
            className="quiz-select"
            value={questionType}
            onChange={(event) => setQuestionType(event.target.value)}
          >
            <option>Mixed</option>
            <option>Multiple Choice</option>
            <option>True / False</option>
            <option>Short Answer</option>
          </select>

          <div className="quiz-summary">
            <span>YOUR QUIZ SETTINGS</span>
            <div><strong>Subject</strong><span>{subject}</span></div>
            <div><strong>Difficulty</strong><span>{difficulty}</span></div>
            <div><strong>Questions</strong><span>{questionCount}</span></div>
            <div><strong>Type</strong><span>{questionType}</span></div>
          </div>

          <button
            className="generate-quiz-button"
            onClick={handleGenerate}
          >
            <span>✦</span> Generate AI Quiz
          </button>

          {notice && (
            <div className="quiz-notice" role="status">
              {notice}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
