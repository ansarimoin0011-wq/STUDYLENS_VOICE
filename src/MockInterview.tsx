
import { useEffect, useMemo, useState } from "react";
import UploadMaterial from "./UploadMaterial";
import "./MockInterview.css";

interface MockInterviewProps {
  materialText: string;
  onTextExtracted: (text: string) => void;
}

interface InterviewQuestion {
  question: string;
  keywords: string[];
}

interface AnswerResult {
  answer: string;
  score: number;
  feedback: string;
}

type Language = "English" | "Hindi" | "Hinglish";
type Difficulty = "Basic" | "Easy" | "Medium" | "Hard";
type VoiceGender = "Male" | "Female";

const generalQuestions: Record<Language, string[]> = {
  English: [
    "Tell me about yourself.",
    "Why do you want to improve your professional skills?",
    "What are your biggest strengths?",
    "Describe a challenge you faced and how you handled it.",
    "How do you manage your time and priorities?",
    "Where do you see yourself in the next five years?",
    "How do you handle feedback and criticism?",
    "Why should an organization select you?",
    "Tell me about a project you have worked on.",
    "What would you like to improve about yourself?",
    "How do you solve an unfamiliar problem?",
    "Describe a situation where you worked in a team.",
    "What motivates you to learn something new?",
    "How do you handle pressure?",
    "What questions would you like to ask an interviewer?",
    "Explain a skill you are currently developing.",
    "How do you make important decisions?",
    "What does success mean to you?",
    "How do you respond when you make a mistake?",
    "Why are you interested in this career?",
  ],
  Hindi: [
    "Apne baare mein bataiye.",
    "Aap apni professional skills kyun improve karna chahte hain?",
    "Aapki sabse badi strengths kya hain?",
    "Kisi aisi problem ke baare mein bataiye jise aapne solve kiya.",
    "Aap apna time aur priorities kaise manage karte hain?",
    "Agle paanch saal mein aap khud ko kahan dekhte hain?",
    "Aap feedback aur criticism ko kaise handle karte hain?",
    "Organization ko aapko select kyun karna chahiye?",
    "Apne kisi project ke baare mein bataiye.",
    "Aap apne andar kya improve karna chahte hain?",
    "Aap kisi naye problem ko kaise solve karenge?",
    "Team ke saath kaam karne ka apna experience bataiye.",
    "Nayi cheezein seekhne ke liye aapko kya motivate karta hai?",
    "Aap pressure ko kaise handle karte hain?",
    "Aap interviewer se kya poochna chahenge?",
    "Aap abhi kaunsi skill develop kar rahe hain?",
    "Aap important decisions kaise lete hain?",
    "Aapke liye success ka kya matlab hai?",
    "Galti hone par aap kya karte hain?",
    "Aap is career mein interested kyun hain?",
  ],
  Hinglish: [
    "Tell me about yourself aur apne background ke baare mein batao.",
    "Aap apni professional skills improve kyun karna chahte ho?",
    "What are your biggest strengths?",
    "Kisi challenge ke baare mein batao jo aapne successfully handle kiya.",
    "How do you manage your time and priorities?",
    "Agle five years mein aap khud ko kahan dekhte ho?",
    "Feedback aur criticism ko aap kaise handle karte ho?",
    "Why should we select you?",
    "Apne kisi project ke baare mein explain karo.",
    "Aap apne andar kya improve karna chahte ho?",
    "Agar koi unfamiliar problem aaye toh aap kaise solve karoge?",
    "Teamwork ka apna experience share karo.",
    "Nayi skills seekhne ke liye aapko kya motivate karta hai?",
    "Pressure mein aap kaise perform karte ho?",
    "Aap interviewer se kya questions poochna chahoge?",
    "Aap abhi kaunsi new skill learn kar rahe ho?",
    "Important decisions aap kaise lete ho?",
    "What does success mean to you?",
    "Agar aapse mistake ho jaye toh aap kya karoge?",
    "Why are you interested in this career?",
  ],
};

const difficultyDescriptions: Record<Difficulty, string> = {
  Basic: "Simple introductory questions",
  Easy: "Basic knowledge and understanding",
  Medium: "Conceptual and practical questions",
  Hard: "Advanced reasoning and detailed questions",
};

function makeMaterialQuestions(
  material: string,
  language: Language,
  difficulty: Difficulty,
): InterviewQuestion[] {
  const sentences = material
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?।])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length >= 35 && sentence.length <= 500);

  const uniqueSentences = Array.from(new Set(sentences));
  const selected = uniqueSentences.slice(0, 100);

return selected.map((sentence) => {    const cleanSentence = sentence.replace(/[.!?।]+$/, "");
    const keywords = cleanSentence
      .toLowerCase()
      .match(/[a-zA-Z0-9]{4,}|[\u0900-\u097F]{3,}/g) || [];

    let question = "";

    if (language === "Hindi") {
      if (difficulty === "Basic") {
        question = `Is material ke is point ko simple language mein samjhaiye: "${cleanSentence}"`;
      } else if (difficulty === "Easy") {
        question = `Is concept ko apne words mein explain kijiye: "${cleanSentence}"`;
      } else if (difficulty === "Medium") {
        question = `Is concept ka practical use kya ho sakta hai? Is statement ke reference mein samjhaiye: "${cleanSentence}"`;
      } else {
        question = `Is concept ka detailed analysis kijiye. Iske applications, limitations aur examples explain kijiye: "${cleanSentence}"`;
      }
    } else if (language === "Hinglish") {
      if (difficulty === "Basic") {
        question = `Is point ko simple words mein explain karo: "${cleanSentence}"`;
      } else if (difficulty === "Easy") {
        question = `Is concept ko apne words mein samjhao: "${cleanSentence}"`;
      } else if (difficulty === "Medium") {
        question = `Is concept ka practical application kya hai? Explain karo: "${cleanSentence}"`;
      } else {
        question = `Is concept ka detailed analysis karo, including applications and limitations: "${cleanSentence}"`;
      }
    } else {
      if (difficulty === "Basic") {
        question = `Can you explain this point in simple words: "${cleanSentence}"?`;
      } else if (difficulty === "Easy") {
        question = `Explain this concept in your own words: "${cleanSentence}".`;
      } else if (difficulty === "Medium") {
        question = `What are the practical applications of this concept? Explain with reference to: "${cleanSentence}".`;
      } else {
        question = `Analyze this concept in detail, including its applications, limitations and examples: "${cleanSentence}".`;
      }
    }

    return {
      question: `${question} `,
      keywords: Array.from(new Set(keywords)).slice(0, 20),
    };
  });
}

function MockInterview({
  materialText,
  onTextExtracted,
}: MockInterviewProps) {
  const [language, setLanguage] = useState<Language>("English");
  const [difficulty, setDifficulty] = useState<Difficulty>("Medium");
  const [voiceGender, setVoiceGender] = useState<VoiceGender>("Female");
  const [questionCount, setQuestionCount] = useState("5");
  const [customCount, setCustomCount] = useState("5");
  const [useMaterial, setUseMaterial] = useState(true);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [results, setResults] = useState<AnswerResult[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [notice, setNotice] = useState("");
  const [showAnswerFeedback, setShowAnswerFeedback] = useState(false);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;

    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
    };
  }, []);

  const currentQuestion = questions[currentIndex];

  const selectedVoice = useMemo(() => {
    const languagePrefix =
      language === "Hindi" ? "hi" : language === "Hinglish" ? "en" : "en";

    const matchingLanguage = voices.filter((voice) =>
      voice.lang.toLowerCase().startsWith(languagePrefix),
    );

    const genderNames =
      voiceGender === "Female"
        ? ["female", "zira", "samantha", "victoria", "karen", "susan", "heera"]
        : ["male", "david", "mark", "daniel", "george", "ravi"];

    const genderVoice = matchingLanguage.find((voice) =>
      genderNames.some((name) => voice.name.toLowerCase().includes(name)),
    );

    return genderVoice || matchingLanguage[0] || voices[0];
  }, [voices, language, voiceGender]);

  function speakQuestion(question: string) {
    if (!("speechSynthesis" in window)) {
      setNotice("Voice playback is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(question);
    utterance.lang =
      language === "Hindi" ? "hi-IN" : language === "Hinglish" ? "en-IN" : "en-US";
    utterance.rate = 0.92;

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    window.speechSynthesis.speak(utterance);
  }

  function stopListening() {
    const recognition = (window as any).__studyLensRecognition;
    if (recognition) {
      recognition.stop();
      (window as any).__studyLensRecognition = null;
    }
    setIsListening(false);
  }

  function startListening() {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setNotice(
        "Speech recognition is not supported in this browser. Please use Google Chrome or type your answer.",
      );
      return;
    }

    stopListening();

    const recognition = new SpeechRecognition();
    recognition.lang =
      language === "Hindi"
        ? "hi-IN"
        : language === "Hinglish"
          ? "en-IN"
          : "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event: any) => {
      let transcript = "";

      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript + " ";
      }

      setAnswer(transcript.trim());
    };

    recognition.onerror = () => {
      setNotice("Microphone issue. Please check browser microphone permission.");
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    (window as any).__studyLensRecognition = recognition;
    recognition.start();
    setIsListening(true);
    setNotice("");
  }

  function startInterview() {
    const count =
      questionCount === "Custom" ? Number(customCount) : Number(questionCount);

    if (!Number.isInteger(count) || count < 1 || count > 50) {
      setNotice("Please enter a question quantity between 1 and 50.");
      return;
    }

    if (useMaterial && !materialText.trim()) {
      setNotice("Please upload study material or select General Interview.");
      return;
    }

    let questionList: InterviewQuestion[] = [];

    if (useMaterial) {
      questionList = makeMaterialQuestions(
        materialText,
        language,
        difficulty,
      );

      if (questionList.length === 0) {
        setNotice(
          "No suitable text sentences were found in this material. Try another text-based file or choose General Interview.",
        );
        return;
      }

      questionList = questionList.slice(0, count);

      if (questionList.length < count) {
        setNotice(
          `Your material produced ${questionList.length} usable questions instead of ${count}. The interview will use ${questionList.length} questions.`,
        );
      } else {
        setNotice("");
      }
    } else {
      const available = generalQuestions[language];

      questionList = Array.from({ length: count }, (_, index) => ({
        question: available[index % available.length],
        keywords: [],
      }));
      setNotice("");
    }

    setQuestions(questionList);
    setCurrentIndex(0);
    setAnswer("");
    setResults([]);
    setShowResult(false);
    setShowAnswerFeedback(false);
    setInterviewStarted(true);
  }

  function evaluateAnswer(
    userAnswer: string,
    question: InterviewQuestion,
  ): AnswerResult {
    const cleanAnswer = userAnswer.trim();

    if (!cleanAnswer) {
      return {
        answer: "",
        score: 0,
        feedback: "No answer was submitted. Try to answer every question.",
      };
    }

    const words = cleanAnswer.toLowerCase().match(/[a-zA-Z0-9]+/g) || [];
    const uniqueWords = Array.from(new Set(words));

    let score = Math.min(45, Math.round(uniqueWords.length * 2));

    if (cleanAnswer.length > 100) score += 10;
    if (cleanAnswer.length > 250) score += 10;
    if (cleanAnswer.length > 450) score += 5;

    if (question.keywords.length > 0) {
      const matches = question.keywords.filter((keyword) =>
        cleanAnswer.toLowerCase().includes(keyword),
      );
      const keywordScore = Math.round(
        (matches.length / question.keywords.length) * 30,
      );
      score += keywordScore;
    } else {
      score += 15;
    }

    score = Math.min(100, score);

    let feedback = "";

    if (score >= 75) {
      feedback =
        "Good effort. Your answer has useful detail. Keep practicing clear and structured explanations.";
    } else if (score >= 45) {
      feedback =
        "Your answer has a reasonable starting point. Add more relevant details, examples and explanation.";
    } else {
      feedback =
        "Your answer needs improvement. Try giving a more complete explanation with relevant points and examples.";
    }

    return {
      answer: cleanAnswer,
      score,
      feedback,
    };
  }

  function submitAnswer() {
    if (showAnswerFeedback || !currentQuestion) return;

    stopListening();
    window.speechSynthesis?.cancel();

    const result = evaluateAnswer(answer, currentQuestion);
    setResults((previous) => [...previous, result]);
    setShowAnswerFeedback(true);
  }

  function nextQuestion() {
    if (currentIndex + 1 >= questions.length) {
      setShowResult(true);
      setInterviewStarted(false);
      setShowAnswerFeedback(false);
      return;
    }

    setCurrentIndex((previous) => previous + 1);
    setAnswer("");
    setShowAnswerFeedback(false);
    setNotice("");
  }

  function resetInterview() {
    stopListening();
    window.speechSynthesis?.cancel();
    setInterviewStarted(false);
    setShowResult(false);
    setQuestions([]);
    setResults([]);
    setCurrentIndex(0);
    setAnswer("");
    setNotice("");
    setShowAnswerFeedback(false);
  }

  const averageScore =
    results.length > 0
      ? Math.round(
          results.reduce((total, result) => total + result.score, 0) /
            results.length,
        )
      : 0;

  if (showResult) {
    return (
      <div className="mi-workspace mi-page-enter">
        <section className="mi-result-card">
          <div className="mi-result-icon">🏆</div>
          <span className="mi-kicker">INTERVIEW COMPLETED</span>
          <h2>Your Practice Report</h2>
          <div className="mi-score-circle">
            <strong>{averageScore}</strong>
            <span>OUT OF 100</span>
          </div>

          <div className="mi-result-stats">
            <div>
              <strong>{results.length}</strong>
              <span>Answered</span>
            </div>
            <div>
              <strong>{results.filter((item) => item.answer).length}</strong>
              <span>Attempted</span>
            </div>
            <div>
              <strong>{averageScore >= 70 ? "Good" : "Practice"}</strong>
              <span>Overall result</span>
            </div>
          </div>

          <h3>Question-wise feedback</h3>
          <div className="mi-feedback-list">
            {results.map((result, index) => (
              <article className="mi-feedback-item" key={index}>
                <div className="mi-feedback-top">
                  <strong>Question {index + 1}</strong>
                  <span>{result.score}/100</span>
                </div>
                <p>{result.answer || "No answer submitted."}</p>
                <small>{result.feedback}</small>
              </article>
            ))}
          </div>

          <p className="mi-disclaimer">
            This score is based on local answer-length and keyword checks. It is
            not an AI assessment of correctness, communication or confidence.
          </p>

          <button className="mi-primary-button" onClick={resetInterview}>
            ↻ Start New Interview
          </button>
        </section>
      </div>
    );
  }

  if (interviewStarted && currentQuestion) {
    return (
      <div className="mi-workspace mi-page-enter">
        <div className="mi-interview-top">
          <div>
            <span className="mi-kicker">LIVE PRACTICE SESSION</span>
            <h2>Mock Interview</h2>
          </div>
          <button className="mi-exit-button" onClick={resetInterview}>
            Exit Interview
          </button>
        </div>

        <div className="mi-progress-info">
          <span>
            QUESTION {currentIndex + 1} OF {questions.length}
          </span>
          <strong>
            {Math.round(((currentIndex + 1) / questions.length) * 100)}%
          </strong>
        </div>
        <div className="mi-progress-track">
          <span
            style={{
              width: `${((currentIndex + 1) / questions.length) * 100}%`,
            }}
          />
        </div>

        <section className="mi-question-card">
          <div className="mi-interviewer">
            <div className="mi-avatar">
              {voiceGender === "Female" ? "👩🏻‍💼" : "👨🏻‍💼"}
            </div>
            <div>
              <strong>AI Interviewer</strong>
              <span>{voiceGender} voice · {language}</span>
            </div>
            <button
              className="mi-speak-button"
              onClick={() => speakQuestion(currentQuestion.question)}
            >
              🔊 Listen
            </button>
          </div>

          <span className="mi-question-label">YOUR QUESTION</span>
          <h3>{currentQuestion.question}</h3>

          {!showAnswerFeedback ? (
            <>
              <label className="mi-answer-label" htmlFor="mi-answer">
                Your answer
              </label>
              <textarea
                id="mi-answer"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                placeholder="Type your answer here, or use the microphone..."
                rows={6}
              />

              <div className="mi-answer-actions">
                <button
                  className={isListening ? "mi-mic-button listening" : "mi-mic-button"}
                  onClick={isListening ? stopListening : startListening}
                >
                  {isListening ? "⏹ Stop Recording" : "🎙️ Answer with Voice"}
                </button>
                <span>{answer.trim().length} characters</span>
              </div>

              <button
                className="mi-primary-button"
                onClick={submitAnswer}
                disabled={!answer.trim()}
              >
                Submit Answer →
              </button>
            </>
          ) : (
            <div className="mi-answer-feedback">
              <span className="mi-kicker">ANSWER RECORDED</span>
              <h3>
                {results[results.length - 1]?.score}/100
              </h3>
              <p>{results[results.length - 1]?.feedback}</p>
              <button className="mi-primary-button" onClick={nextQuestion}>
                {currentIndex + 1 === questions.length
                  ? "View Final Report →"
                  : "Next Question →"}
              </button>
            </div>
          )}
        </section>

        {notice && <div className="mi-notice">{notice}</div>}
      </div>
    );
  }

  return (
    <div className="mi-workspace mi-page-enter">
      <section className="mi-welcome">
        <div>
          <span className="mi-kicker">YOUR CAREER PRACTICE STUDIO</span>
          <h2>Practice today. Perform better tomorrow.</h2>
          <p>
            Prepare for interviews in your preferred language, choose your
            difficulty and practice using your own study material.
          </p>
        </div>
        <div className="mi-welcome-icon">🎙️</div>
      </section>

      <div className="mi-setup-grid">
        <section className="mi-setup-card">
          <div className="mi-section-heading">
            <span>01</span>
            <div>
              <h3>Interview preferences</h3>
              <p>Set up your interview experience.</p>
            </div>
          </div>

          <label className="mi-label" htmlFor="mi-language">
            Interview language
          </label>
          <select
            id="mi-language"
            className="mi-select"
            value={language}
            onChange={(event) => setLanguage(event.target.value as Language)}
          >
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
            <option value="Hinglish">Hinglish</option>
          </select>

          <label className="mi-label">Interviewer voice</label>
          <div className="mi-choice-grid">
            <button
              className={voiceGender === "Female" ? "mi-choice active" : "mi-choice"}
              onClick={() => setVoiceGender("Female")}
            >
              👩🏻‍💼 Female
            </button>
            <button
              className={voiceGender === "Male" ? "mi-choice active" : "mi-choice"}
              onClick={() => setVoiceGender("Male")}
            >
              👨🏻‍💼 Male
            </button>
          </div>
          <p className="mi-hint">
            Available voices depend on your browser and operating system.
          </p>

          <label className="mi-label" htmlFor="mi-difficulty">
            Difficulty level
          </label>
          <select
            id="mi-difficulty"
            className="mi-select"
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value as Difficulty)}
          >
            <option value="Basic">Basic</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <p className="mi-hint">{difficultyDescriptions[difficulty]}</p>

          <label className="mi-label" htmlFor="mi-count">
            Number of questions
          </label>
          <select
            id="mi-count"
            className="mi-select"
            value={questionCount}
            onChange={(event) => setQuestionCount(event.target.value)}
          >
            <option value="5">5 Questions</option>
            <option value="10">10 Questions</option>
            <option value="15">15 Questions</option>
            <option value="20">20 Questions</option>
            <option value="Custom">Custom quantity</option>
          </select>

          {questionCount === "Custom" && (
            <input
              className="mi-select mi-custom-input"
              type="number"
              min="1"
              max="50"
              value={customCount}
              onChange={(event) => setCustomCount(event.target.value)}
              placeholder="Enter 1 to 50"
            />
          )}
        </section>

        <section className="mi-setup-card">
          <div className="mi-section-heading">
            <span>02</span>
            <div>
              <h3>Choose interview source</h3>
              <p>Practice from your own material or general questions.</p>
            </div>
          </div>

          <label className="mi-source-option">
            <input
              type="radio"
              checked={useMaterial}
              onChange={() => setUseMaterial(true)}
            />
            <span>
              <strong>Use my study material</strong>
              <small>Questions based on your uploaded content.</small>
            </span>
          </label>

          <label className="mi-source-option">
            <input
              type="radio"
              checked={!useMaterial}
              onChange={() => setUseMaterial(false)}
            />
            <span>
              <strong>General interview</strong>
              <small>Practice common interview questions.</small>
            </span>
          </label>

          {useMaterial && (
            <>
              <div className="mi-material-status">
                {materialText.trim() ? (
                  <>
                    <span className="mi-ready-dot" />
                    <div>
                      <strong>Study material available</strong>
                      <p>
                        {materialText.length.toLocaleString()} characters ready
                        to use.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <span>📄</span>
                    <div>
                      <strong>No material selected</strong>
                      <p>Upload a file to prepare a material-based interview.</p>
                    </div>
                  </>
                )}
              </div>

              <UploadMaterial onTextExtracted={onTextExtracted} />
            </>
          )}

          <div className="mi-setup-summary">
            <span>YOUR INTERVIEW SETTINGS</span>
            <div><strong>Language</strong><b>{language}</b></div>
            <div><strong>Voice</strong><b>{voiceGender}</b></div>
            <div><strong>Difficulty</strong><b>{difficulty}</b></div>
            <div>
              <strong>Questions</strong>
              <b>
                {questionCount === "Custom" ? customCount : questionCount}
              </b>
            </div>
            <div>
              <strong>Source</strong>
              <b>{useMaterial ? "My Material" : "General"}</b>
            </div>
          </div>

          <button className="mi-primary-button" onClick={startInterview}>
            ✦ Start Mock Interview
          </button>

          {notice && <div className="mi-notice">{notice}</div>}
        </section>
      </div>

      <div className="mi-disclaimer">
        <strong>Practice mode:</strong> This version uses local question
        preparation and basic answer checks. It does not yet connect to an
        external AI model. Browser speech availability varies by device.
      </div>
    </div>
  );
}

export default MockInterview;
