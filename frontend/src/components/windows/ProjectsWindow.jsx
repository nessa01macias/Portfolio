import { useState } from 'react'
import './WindowContent.css'
import WindowBackground from './WindowBackground'

const projectsData = [
  {
    type: "project",
    id: "lenguistiq",
    filename: "Lenguistiq.txt",
    icon: "💡",
    size: "156KB",
    date: "01/23/2026",
    image: "/resources/Lenguistiq.png",
    title: "Lenguistiq",
    tagline: "Finnish grammar AI that actually explains why words change.",
    stats: "30+ daily users • 2,000+ views",
    link: "https://lenguistiq.com",
    linkText: "Visit Lenguistiq.com"
  },
  {
    type: "project",
    id: "wolt-cravings",
    filename: "Wolt_Cravings.txt",
    icon: "🏆",
    size: "89KB",
    date: "11/15/2025",
    image: "/resources/Wolt.png",
    title: "Wolt Cravings",
    tagline: "Visual food search. See it on TikTok, find it on Wolt.",
    stats: "🏆 1st place at Junction 2025 • 1,500+ participants",
    link: "https://www.youtube.com/watch?v=_uVx6zb9HIw",
    linkText: "Watch Demo"
  },
  {
    type: "project",
    id: "clarity",
    filename: "Clarity_KILLED.txt",
    icon: "🥑",
    size: "45KB",
    date: "03/20/2025",
    image: "/resources/Clarity.png",
    title: "Clarity",
    subtitle: "Aalto Founder Sprint | 2025 | Team of 3",
    badge: "VALIDATED & KILLED",
    tagline: "AI recruiting screening that actually worked.",
    validation: [
      "20+ user interviews in 3 weeks",
      "Built working MVP",
      "Got 1 pilot customer, could have found more"
    ],
    decision: "We didn't want to build HR tech for 10 years. We killed it and moved on.",
    link: "https://clarity-2acm.onrender.com/",
    linkText: "View Landing Page"
  },
  {
    type: "project",
    id: "github",
    filename: "More_on_GitHub.txt",
    icon: "📦",
    size: "12KB",
    date: "01/23/2026",
    title: "More Projects on GitHub",
    tagline: "Open source contributions, side projects, and experiments.",
    link: "https://github.com/nessa01macias",
    linkText: "Visit GitHub"
  }
]

const ProjectsWindow = () => {
  const [selectedFile, setSelectedFile] = useState(null)

  const renderFileContent = () => {
    if (!selectedFile) {
      return (
        <div className="file-placeholder">
          <p>👆 Click a project to view details</p>
        </div>
      )
    }

    return (
      <div className="file-viewer">
        <div className="file-viewer-header">
          <span className="file-viewer-icon">{selectedFile.icon}</span>
          <span className="file-viewer-filename">{selectedFile.filename}</span>
        </div>
        <div className="file-viewer-content">
          {selectedFile.image && (
            <div className="project-screenshot">
              <img src={selectedFile.image} alt={selectedFile.title} />
            </div>
          )}

          <div className="project-header">
            <div className="file-title">{selectedFile.icon} {selectedFile.title}</div>
            {selectedFile.badge && (
              <span className="project-badge">{selectedFile.badge}</span>
            )}
          </div>

          {selectedFile.subtitle && (
            <div className="file-period">{selectedFile.subtitle}</div>
          )}

          {selectedFile.tagline && (
            <p className="project-tagline">{selectedFile.tagline}</p>
          )}

          {selectedFile.stats && (
            <p className="project-stats">{selectedFile.stats}</p>
          )}

          {selectedFile.validation && (
            <div className="project-section">
              <strong>THE VALIDATION:</strong>
              <div className="project-validation">
                {selectedFile.validation.map((item, idx) => (
                  <div key={idx}>✓ {item}</div>
                ))}
              </div>
            </div>
          )}

          {selectedFile.decision && (
            <div className="project-section project-decision">
              <p>{selectedFile.decision}</p>
            </div>
          )}

          {selectedFile.link && (
            <a
              href={selectedFile.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-btn"
            >
              [{selectedFile.linkText} →]
            </a>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="window-content-projects explorer-mode">
      <WindowBackground type="image" src="/resources/background.jpg" />
      <div className="explorer-container">
        <div className="explorer-tree">
          <div className="tree-root">
            <span className="tree-icon">📁</span> Projects
          </div>

          <div className="tree-folder-items" style={{ marginLeft: '8px' }}>
            {projectsData.map((item) => (
              <div
                key={item.id}
                className={`tree-file ${selectedFile?.id === item.id ? 'selected' : ''}`}
                onClick={() => setSelectedFile(item)}
              >
                <span className="tree-icon">{item.icon}</span>
                <span className="tree-filename">{item.filename}</span>
                <span className="tree-file-meta">
                  <span>{item.size}</span>
                  <span>{item.date}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="explorer-content">
          {renderFileContent()}
        </div>
      </div>

      <div className="career-stats">
        <span>💡 Projects: 3+</span>
        <span className="stats-separator">|</span>
        <span>🏆 Hackathon Wins: 1</span>
        <span className="stats-separator">|</span>
        <span>👥 Active Users: 30+</span>
        <span className="stats-separator">|</span>
        <span>📊 Page Views: 2,000+</span>
      </div>
    </div>
  )
}

export default ProjectsWindow
