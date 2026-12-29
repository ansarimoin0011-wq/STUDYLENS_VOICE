import { useState } from "react";
import "./App.css";
import UploadMaterial from "./UploadMaterial";
import QuizZone from "./QuizZone";
import BookLibrary from "./BookLibrary";
import MockInterview from "./MockInterview";

type Tab =
  | "Home"
  | "Study Mode"
  | "AI Quiz"
  | "Mock Interview"
  | "AI Tutor"
  | "Material Library";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("Home");
  const [materialText, setMaterialText] = useState("");

  const navigation: Tab[] = [
    "Home",
    "Study Mode",
    "AI Quiz",
    "Mock Interview",
    "AI Tutor",
    "Material Library",
  ];

  function openTab(tab: Tab) {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header className="navbar">
        <button className="logo" onClick={() => openTab("Home")}>
          <span className="logo-icon">
            <span className="logo-symbol">S</span>
            <span className="logo-spark">✦</span>
          </span>
          <span>
            StudyLens<span className="logo-accent"> Voice</span>
          </span>
        </button>

        <nav className="nav-links">
          {navigation.map((item) => (
            <button
              key={item}
              className={activeTab === item ? "nav-link active" : "nav-link"}
              onClick={() => openTab(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="theme-button"
            onClick={() => setDarkMode((previous) => !previous)}
            aria-label="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
          <span className="profile-button">Student</span>
        </div>
      </header>

      <main className="main-content">
        {/* HOME PAGE */}
        {activeTab === "Home" && (
          <div className="page-enter">
            <section className="hero">
              <div className="hero-content">
                <div className="eyebrow">
                  <span className="status-dot" />
                  YOUR PERSONAL AI LEARNING COMPANION
                </div>

                <h1>
                  Learn smarter.
                  <br />
                  <span>Speak with confidence.</span>
                </h1>

                <p className="hero-description">
                  Learn from your own materials, test your knowledge,
                  practice interviews and improve one step at a time.
                </p>

                <div className="hero-buttons">
                  <button
                    className="primary-button"
                    onClick={() => openTab("Study Mode")}
                  >
                    Start Learning →
                  </button>

                  <button
                    className="secondary-button"
                    onClick={() => openTab("AI Quiz")}
                  >
                    Explore AI Quiz
                  </button>
                </div>

                <div className="hero-note">
                  <span>✓</span> Your own study materials
                  <span>✓</span> Learn at your own pace
                </div>
              </div>

              <div className="hero-visual">
                <div className="visual-orbit orbit-one" />
                <div className="visual-orbit orbit-two" />
                <div className="visual-glow" />

                <div className="learning-card">
                  <div className="card-top">
                    <span className="card-label">YOUR LEARNING SPACE</span>
                    <span className="live-dot" />
                  </div>

                  <div className="brain-icon">🧠</div>

                  <h3>Your next breakthrough starts here.</h3>

                  <p>
                    Understand concepts. Practice answers. Build confidence.
                  </p>

                  <div className="mini-stats">
                    <div>
                      <strong>01</strong>
                      <span>Learn</span>
                    </div>
                    <div>
                      <strong>02</strong>
                      <span>Practice</span>
                    </div>
                    <div>
                      <strong>03</strong>
                      <span>Improve</span>
                    </div>
                  </div>
                </div>

                <div className="floating-badge">
                  ✦ Learn smarter with AI
                </div>
              </div>
            </section>

            {/* LEARNING FEATURES */}
            <section className="section">
              <div className="section-heading">
                <span className="section-label">YOUR LEARNING JOURNEY</span>
                <h2>What would you like to do today?</h2>
                <p>
                  Choose a space and start working towards your goals.
                </p>
              </div>

              <div className="feature-grid">
                <button
                  className="feature-card"
                  onClick={() => openTab("Study Mode")}
                >
                  <span className="feature-icon purple">📚</span>
                  <span className="feature-tag">LEARN & UNDERSTAND</span>
                  <h3>Study Mode</h3>
                  <p>Upload notes and understand difficult concepts.</p>
                  <span className="feature-link">
                    Open Study Mode →
                  </span>
                </button>

                <button
                  className="feature-card"
                  onClick={() => openTab("AI Quiz")}
                >
                  <span className="feature-icon blue">🧠</span>
                  <span className="feature-tag">TEST YOUR KNOWLEDGE</span>
                  <h3>AI Quiz Zone</h3>
                  <p>
                    Select a subject and prepare a quiz from your material.
                  </p>
                  <span className="feature-link">Build a quiz →</span>
                </button>

                <button
                  className="feature-card"
                  onClick={() => openTab("Mock Interview")}
                >
                  <span className="feature-icon green">🎙️</span>
                  <span className="feature-tag">CAREER PREPARATION</span>
                  <h3>Mock Interview</h3>
                  <p>
                    Practice HR and technical interview questions.
                  </p>
                  <span className="feature-link">
                    Practice interview →
                  </span>
                </button>

                <button
                  className="feature-card"
                  onClick={() => openTab("Material Library")}
                >
                  <span className="feature-icon orange">📖</span>
                  <span className="feature-tag">STUDY RESOURCES</span>
                  <h3>Material Library</h3>
                  <p>
                    Explore school books, college resources and career skills.
                  </p>
                  <span className="feature-link">Browse library →</span>
                </button>
              </div>
            </section>

            {/* HOME PAGE BOTTOM SECTION */}
            <section className="section">
              <div className="section-heading">
                <span className="section-label">YOUR NEXT CHAPTER</span>
                <h2>Knowledge opens new possibilities.</h2>
                <p>
                  Every new skill, every page and every question
                  can take you closer to your goals.
                </p>
              </div>

              <div className="home-bottom-card">
                <div className="home-bottom-icon">✦</div>
                <div>
                  <h3>Don't just study. Understand.</h3>
                  <p>
                    Discover something new, build useful skills
                    and keep growing every day.
                  </p>
                </div>
                <button
                  className="secondary-button"
                  onClick={() => openTab("Material Library")}
                >
                  Explore Knowledge →
                </button>
              </div>
            </section>
          </div>
        )}

        {/* STUDY MODE */}
        {activeTab === "Study Mode" && (
          <section className="workspace page-enter">
            <div className="workspace-heading">
              <span className="section-label">FOCUS ON LEARNING</span>
              <h1>Study Mode</h1>
              <p>
                Upload your notes to get started with your study session.
              </p>
            </div>

            <UploadMaterial onTextExtracted={setMaterialText} />

            {materialText && (
              <div className="status-panel">
                <strong>Material received</strong>
                <p>
                  {materialText.length} characters of text extracted.
                </p>

                <button
                  className="primary-button"
                  onClick={() => openTab("AI Quiz")}
                >
                  Create a quiz from this material →
                </button>
              </div>
            )}
          </section>
        )}

        {/* AI QUIZ */}
        {activeTab === "AI Quiz" && (
          <section className="workspace page-enter">
            <div className="workspace-heading">
              <span className="section-label">
                TEST YOUR UNDERSTANDING
              </span>
              <h1>AI Quiz Zone</h1>
              <p>
                Choose a subject, add your study material and prepare your quiz.
              </p>
            </div>

            <QuizZone
              materialText={materialText}
              onTextExtracted={setMaterialText}
            />
          </section>
        )}

        {/* MOCK INTERVIEW */}
        {activeTab === "Mock Interview" && (
          <section className="workspace page-enter">
            <div className="workspace-heading">
              <span className="section-label">CAREER PREPARATION</span>
              <h1>Mock Interview</h1>
              <p>
                Practice your interview skills. Full interview
                functionality is coming next.
              </p>
            </div>

            <div className="coming-card">
              🎙️ Your interview practice workspace is being prepared.
            </div>
          </section>
        )}

        {/* AI TUTOR */}
        {activeTab === "AI Tutor" && (
          <section className="workspace page-enter">
            <div className="workspace-heading">
              <span className="section-label">
                PERSONAL LEARNING ASSISTANT
              </span>
              <h1>AI Study Assistant</h1>
              <p>
                Get simple explanations for difficult topics.
                AI connection is a future step.
              </p>
            </div>

            <div className="coming-card">
              💡 Your AI Tutor workspace is coming next.
            </div>
          </section>
        )}

        {/* MATERIAL LIBRARY */}
        {activeTab === "Material Library" && (
          <section className="workspace page-enter">
            <BookLibrary />
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <button className="logo" onClick={() => openTab("Home")}>
          <span className="logo-icon">
            <span className="logo-symbol">S</span>
          </span>

          <span>
            StudyLens<span className="logo-accent"> Voice</span>
          </span>
        </button>

        <p>Learn. Practice. Improve.</p>

        <span>© 2026 StudyLens Voice</span>
      </footer>
    </div>
  );
}

export default App;
