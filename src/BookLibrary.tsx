
import { useMemo, useState } from "react";
import "./BookLibrary.css";

type Resource = {
  title: string;
  subject: string;
  category: string;
  level: string;
  source: string;
  url: string;
  description: string;
  icon: string;
  kind: "Book" | "Course" | "Knowledge";
};

const schoolSubjects = [
  "Mathematics", "Science", "English", "Hindi", "Social Science",
  "Physics", "Chemistry", "Biology", "History", "Geography",
  "Political Science", "Economics", "Accountancy", "Business Studies",
  "Computer Science", "Sanskrit"
];

const schoolResources: Resource[] = Array.from({ length: 12 }, (_, i) => {
  const grade = i + 1;
  const subjects = grade <= 5
    ? ["Mathematics", "English", "Hindi", "Environmental Studies"]
    : grade <= 10
    ? ["Mathematics", "Science", "English", "Social Science", "Hindi"]
    : schoolSubjects;

  return subjects.map((subject) => ({
    title: `Class ${grade} — ${subject}`,
    subject,
    category: grade >= 11
      ? ["Physics", "Chemistry", "Biology", "Mathematics", "Computer Science"].includes(subject)
        ? "Science"
        : ["Accountancy", "Business Studies", "Economics"].includes(subject)
        ? "Commerce"
        : "Arts"
      : "School",
    level: `Class ${grade}`,
    source: "NCERT / ePathshala",
    url: "https://epathshala.nic.in/",
    description: `Official learning resources for Class ${grade}.`,
    icon: "📘",
    kind: "Book" as const,
  }));
}).flat();

const resources: Resource[] = [
  ...schoolResources,
  {
    title: "Biology 2e", subject: "Biology", category: "Science",
    level: "College", source: "OpenStax",
    url: "https://openstax.org/details/books/biology-2e",
    description: "Free introductory college biology textbook.",
    icon: "🧬", kind: "Book"
  },
  {
    title: "Chemistry 2e", subject: "Chemistry", category: "Science",
    level: "College", source: "OpenStax",
    url: "https://openstax.org/details/books/chemistry-2e",
    description: "College chemistry textbook and learning resource.",
    icon: "⚗️", kind: "Book"
  },
  {
    title: "University Physics", subject: "Physics", category: "Science",
    level: "College", source: "OpenStax",
    url: "https://openstax.org/subjects/science",
    description: "Free university-level physics learning resources.",
    icon: "🔭", kind: "Book"
  },
  {
    title: "Calculus", subject: "Mathematics", category: "Science",
    level: "College", source: "OpenStax",
    url: "https://openstax.org/subjects/math",
    description: "Free college mathematics textbooks.",
    icon: "📐", kind: "Book"
  },
  {
    title: "Principles of Economics", subject: "Economics", category: "Commerce",
    level: "College", source: "OpenStax",
    url: "https://openstax.org/subjects/business",
    description: "Economics and business learning resources.",
    icon: "📊", kind: "Book"
  },
  {
    title: "Introduction to Sociology", subject: "Sociology", category: "Arts",
    level: "College", source: "OpenStax",
    url: "https://openstax.org/subjects/social-sciences",
    description: "Free social science textbooks.",
    icon: "🌍", kind: "Book"
  },
  {
    title: "SWAYAM University Courses", subject: "Multiple Subjects",
    category: "University", level: "University",
    source: "SWAYAM", url: "https://swayam.gov.in/",
    description: "Courses from Indian universities and institutions.",
    icon: "🏛️", kind: "Course"
  },
];

const careerCourses = [
  ["Graphic Design", "🎨", "Design principles, typography and visual communication."],
  ["UI/UX Design", "🖥️", "User research, wireframes, interfaces and prototypes."],
  ["Data Analytics", "📊", "Spreadsheets, SQL, dashboards and data storytelling."],
  ["Data Science", "🧪", "Python, statistics, machine learning and projects."],
  ["Web Development", "💻", "HTML, CSS, JavaScript and frontend development."],
  ["Artificial Intelligence", "🤖", "AI fundamentals, machine learning and practical tools."],
  ["Cybersecurity", "🔐", "Security basics, networking and safe computing."],
  ["Digital Marketing", "📱", "SEO, content, social media and online campaigns."],
  ["Video Editing", "🎬", "Editing, storytelling, sound and visual production."],
  ["Python Programming", "🐍", "Programming foundations and practical projects."],
  ["Cloud Computing", "☁️", "Cloud concepts, deployment and infrastructure."],
  ["Business & Entrepreneurship", "🚀", "Business models, planning and startup fundamentals."],
  ["Communication Skills", "🎤", "Speaking, writing and presentation skills."],
  ["Project Management", "📋", "Planning, teamwork and delivery fundamentals."],
  ["Financial Literacy", "💰", "Budgeting, saving, banking and money basics."],
  ["Photography", "📷", "Composition, lighting and visual storytelling."],
];

const knowledgeItems = [
  ["Personal Finance", "💰", "Learn budgeting, saving and responsible money habits."],
  ["Communication", "💬", "Build confidence in speaking and writing."],
  ["Critical Thinking", "🧩", "Improve reasoning, decisions and problem solving."],
  ["Productivity", "⏳", "Learn time management and effective study habits."],
  ["Mental Models", "🧠", "Understand frameworks for everyday decisions."],
  ["Career Planning", "🧭", "Explore career paths, portfolios and job readiness."],
];

const freeLearningLinks = [
  {
    name: "Great Learning Academy",
    detail: "Free introductory courses across design, data and technology.",
    url: "https://www.mygreatlearning.com/academy"
  },
  {
    name: "freeCodeCamp",
    detail: "Free coding lessons and hands-on programming projects.",
    url: "https://www.freecodecamp.org/learn/"
  },
  {
    name: "Kaggle Learn",
    detail: "Practical micro-courses in Python, data and machine learning.",
    url: "https://www.kaggle.com/learn"
  },
  {
    name: "SWAYAM",
    detail: "Courses from Indian universities and institutions.",
    url: "https://swayam.gov.in/"
  },
];

export default function BookLibrary() {
  const [section, setSection] = useState("Discover");
  const [level, setLevel] = useState("School");
  const [grade, setGrade] = useState("Class 10");
  const [stream, setStream] = useState("Science");
  const [degree, setDegree] = useState("B.A.");
  const [year, setYear] = useState("1");
  const [university, setUniversity] = useState("");
  const [subject, setSubject] = useState("All");
  const [search, setSearch] = useState("");

  const availableSubjects = useMemo(() => {
    if (level === "School") {
      const classNumber = Number(grade.replace("Class ", ""));
      if (classNumber <= 5) return ["All", "Mathematics", "English", "Hindi", "Environmental Studies"];
      if (classNumber <= 10) return ["All", "Mathematics", "Science", "English", "Social Science", "Hindi"];
      if (stream === "Science") return ["All", "Physics", "Chemistry", "Mathematics", "Biology", "Computer Science", "English"];
      if (stream === "Commerce") return ["All", "Accountancy", "Business Studies", "Economics", "Mathematics", "English"];
      return ["All", "History", "Geography", "Political Science", "Economics", "Sociology", "English"];
    }
    return ["All", ...schoolSubjects, "Business", "Computer Science", "Psychology", "Sociology"];
  }, [level, grade, stream]);

  const filteredResources = useMemo(() => {
    return resources.filter((item) => {
      const levelMatch = level === "School"
        ? item.level === grade
        : level === "College" || level === "University"
        ? item.level === "College" || item.level === "University"
        : true;

      const streamMatch = level !== "School" || Number(grade.replace("Class ", "")) <= 10 ||
        stream === "All" || item.category === stream || item.category === "School";

      const subjectMatch = subject === "All" || item.subject === subject;
      const searchMatch = `${item.title} ${item.subject} ${item.description}`.toLowerCase().includes(search.toLowerCase());

      return levelMatch && streamMatch && subjectMatch && searchMatch;
    });
  }, [level, grade, stream, subject, search]);

  const filteredCareers = careerCourses.filter((course) =>
    `${course[0]} ${course[2]}`.toLowerCase().includes(search.toLowerCase())
  );

  function resetFinder() {
    setLevel("School");
    setGrade("Class 10");
    setStream("Science");
    setDegree("B.A.");
    setYear("1");
    setUniversity("");
    setSubject("All");
    setSearch("");
  }

  return (
    <div className="book-library">
      <section className="library-welcome">
        <span className="library-eyebrow">STUDYLENS KNOWLEDGE HUB</span>
        <h2>A library for every <em>curious mind.</em></h2>
        <p>School books, university resources, career skills and knowledge for life — explore what you want to become.</p>
        <div className="library-welcome-stats">
          <span>📚 School learning</span>
          <span>🎓 Higher education</span>
          <span>🚀 Career skills</span>
          <span>🌱 Life knowledge</span>
        </div>
      </section>

      <div className="library-dashboard">
        <button className="library-dashboard-card" onClick={() => setSection("Discover")}>
          <span>📖</span><strong>Free Knowledge</strong><small>Explore books and learning resources</small>
        </button>
        <button className="library-dashboard-card" onClick={() => setSection("Career")}>
          <span>🚀</span><strong>Career Courses</strong><small>Learn skills for modern careers</small>
        </button>
        <button className="library-dashboard-card" onClick={() => setSection("Life")}>
          <span>🌿</span><strong>Books for Life</strong><small>Build useful everyday knowledge</small>
        </button>
        <button className="library-dashboard-card" onClick={() => setSection("Find")}>
          <span>🎯</span><strong>Find My Book</strong><small>Choose your class, year and subject</small>
        </button>
      </div>

      <div className="library-main-tabs">
        {["Discover", "Find", "Career", "Life"].map((item) => (
          <button key={item} className={section === item ? "active" : ""} onClick={() => setSection(item)}>
            {item === "Discover" ? "📚 Discover" : item === "Find" ? "🎯 Find My Books" : item === "Career" ? "🚀 Career Courses" : "🌿 Knowledge for Life"}
          </button>
        ))}
      </div>

      {section === "Find" && (
        <section className="book-finder">
          <div className="finder-heading">
            <span className="library-eyebrow">PERSONAL BOOK FINDER</span>
            <h2>Let's find the right book for you.</h2>
            <p>Choose your education level first. We will narrow down the resources.</p>
          </div>

          <div className="finder-grid">
            <label>
              <span>1. What are you studying?</span>
              <select value={level} onChange={(e) => { setLevel(e.target.value); setSubject("All"); }}>
                <option>School</option>
                <option>College</option>
                <option>University</option>
              </select>
            </label>

            {level === "School" && (
              <label>
                <span>2. Select your class</span>
                <select value={grade} onChange={(e) => { setGrade(e.target.value); setSubject("All"); }}>
                  {Array.from({ length: 12 }, (_, i) => <option key={i}>Class {i + 1}</option>)}
                </select>
              </label>
            )}

            {level !== "School" && (
              <>
                <label>
                  <span>2. Degree / Programme</span>
                  <select value={degree} onChange={(e) => setDegree(e.target.value)}>
                    {["B.A.", "B.Sc.", "B.Com.", "BCA", "BBA", "B.Tech", "B.Des", "B.Voc", "M.A.", "M.Sc.", "M.Com.", "MCA", "MBA", "M.Tech", "Other"].map((d) => <option key={d}>{d}</option>)}
                  </select>
                </label>
                <label>
                  <span>3. University name (optional)</span>
                  <input value={university} onChange={(e) => setUniversity(e.target.value)} placeholder="Type your university name" />
                </label>
                <label>
                  <span>4. Select year</span>
                  <select value={year} onChange={(e) => setYear(e.target.value)}>
                    {["1", "2", "3", "4", "5", "6"].map((y) => <option key={y} value={y}>Year {y}</option>)}
                  </select>
                </label>
              </>
            )}

            {level === "School" && Number(grade.replace("Class ", "")) >= 11 && (
              <label>
                <span>3. Select your stream</span>
                <select value={stream} onChange={(e) => { setStream(e.target.value); setSubject("All"); }}>
                  <option>Science</option><option>Commerce</option><option>Arts</option>
                </select>
              </label>
            )}

            <label>
              <span>{level === "School" ? "4. Choose subject" : "5. Choose subject"}</span>
              <select value={subject} onChange={(e) => setSubject(e.target.value)}>
                {availableSubjects.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
          </div>

          <div className="finder-actions">
            <button className="finder-reset" onClick={resetFinder}>Reset filters</button>
            <span>
              {level === "School" ? `${grade}${Number(grade.replace("Class ", "")) >= 11 ? ` · ${stream}` : ""}` : `${degree} · Year ${year}${university ? ` · ${university}` : ""}`}
            </span>
          </div>

          <div className="finder-results-heading">
            <h3>Recommended learning resources</h3>
            <span>{filteredResources.length} results</span>
          </div>
          <div className="books-grid">
            {filteredResources.map((item) => (
              <article className="book-card" key={item.title}>
                <div className="book-cover"><span>{item.icon}</span><small>{item.level}</small></div>
                <div className="book-details">
                  <span className="book-category">{item.category} · {item.kind}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <small className="book-source">Source: {item.source}</small>
                  <a className="book-read-button" href={item.url} target="_blank" rel="noreferrer">Open resource ↗</a>
                </div>
              </article>
            ))}
          </div>
          {filteredResources.length === 0 && <p className="library-empty">No exact match in the current catalogue. Try another subject or browse Discover.</p>}
          <p className="finder-disclaimer">University syllabi differ by institution. The university name is collected to help identify the student's context; this demo catalogue does not yet fetch university-specific syllabi automatically.</p>
        </section>
      )}

      {section === "Discover" && (
        <section className="library-discover">
          <div className="library-section-heading">
            <div><span className="library-eyebrow">START EXPLORING</span><h2>Knowledge without boundaries.</h2></div>
            <button onClick={() => setSection("Find")}>Find books for my class →</button>
          </div>
          <div className="library-feature-grid">
            <button onClick={() => { setSection("Find"); setLevel("School"); }}>
              <span>🏫</span><strong>Classes 1–12</strong><small>NCERT school learning resources</small>
            </button>
            <button onClick={() => { setSection("Find"); setLevel("College"); }}>
              <span>🎓</span><strong>College Books</strong><small>Science, arts, commerce and more</small>
            </button>
            <button onClick={() => { setSection("Find"); setLevel("University"); }}>
              <span>🏛️</span><strong>University Learning</strong><small>Higher education and open courses</small>
            </button>
            <button onClick={() => setSection("Career")}>
              <span>💡</span><strong>Professional Skills</strong><small>Learn practical career skills</small>
            </button>
          </div>
          <div className="library-section-heading">
            <div><span className="library-eyebrow">TRUSTED LEARNING PLATFORMS</span><h2>Explore free learning websites.</h2></div>
          </div>
          <div className="learning-platform-grid">
            {freeLearningLinks.map((link) => (
              <a href={link.url} target="_blank" rel="noreferrer" key={link.name}>
                <strong>{link.name} ↗</strong><p>{link.detail}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      {section === "Career" && (
        <section>
          <div className="library-section-heading">
            <div><span className="library-eyebrow">SKILLS FOR THE REAL WORLD</span><h2>What would you like to learn?</h2><p>Explore modern career paths and start with beginner-friendly resources.</p></div>
          </div>
          <input className="library-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search career skills..." />
          <div className="career-course-grid">
            {filteredCareers.map((course) => (
              <article className="career-course-card" key={course[0]}>
                <span>{course[1]}</span><h3>{course[0]}</h3><p>{course[2]}</p>
                <a href="https://www.mygreatlearning.com/academy" target="_blank" rel="noreferrer">Explore free courses ↗</a>
              </article>
            ))}
          </div>
          <div className="learning-platform-grid">
            {freeLearningLinks.map((link) => (
              <a href={link.url} target="_blank" rel="noreferrer" key={link.name}>
                <strong>{link.name} ↗</strong><p>{link.detail}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      {section === "Life" && (
        <section>
          <div className="library-section-heading">
            <div><span className="library-eyebrow">LEARNING BEYOND THE CLASSROOM</span><h2>Knowledge for a better life.</h2><p>Useful topics for everyday decisions, confidence and personal growth.</p></div>
          </div>
          <div className="life-knowledge-grid">
            {knowledgeItems.map((item) => (
              <article key={item[0]}>
                <span>{item[1]}</span><h3>{item[0]}</h3><p>{item[2]}</p>
                <a href="https://www.open.edu/openlearn/" target="_blank" rel="noreferrer">Explore free learning ↗</a>
              </article>
            ))}
          </div>
          <div className="life-book-callout">
            <h3>Explore books for life and personal growth.</h3>
            <p>Open educational reading collections and free learning materials.</p>
            <a href="https://www.rekhta.org/ebooks" target="_blank" rel="noreferrer">Explore Rekhta eBooks ↗</a>
          </div>
        </section>
      )}

      <footer className="library-footer-note">
        <strong>StudyLens free learning directory</strong>
        <p>We link to original providers. Some platforms offer free learning but may charge for certificates, assessments or optional services. Book availability, language and download permissions are controlled by each provider.</p>
      </footer>
    </div>
  );
}
