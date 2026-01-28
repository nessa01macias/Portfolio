import { useState } from 'react'
import './WindowContent.css'
import WindowBackground from './WindowBackground'

const readmeFile = {
  type: "readme",
  id: "readme",
  filename: "README.txt",
  icon: "📄",
  size: "1KB",
  date: "01/23/2026",
  title: "ABOUT THIS FOLDER",
  company: "",
  period: "",
  description: "When I moved here at 20, I had to work 2 jobs to survive. I got promoted at both and still shipped products. Turns out I'm good at executing under pressure. Now I want to channel that into something bigger.\n\n- Melany",
  bullets: [],
  learned: null
}

const careerData = [
  {
    year: "2022-2023",
    items: [
      {
        type: "job",
        id: "nokia",
        filename: "Nokia_PM_Trainee.txt",
        icon: "💼",
        size: "12KB",
        date: "05/15/2023",
        title: "IT Project Manager Trainee",
        company: "Nokia, Helsinki",
        period: "Nov 2022 – May 2023",
        description: "My first tech job. Supported delivery of projects worth millions. Mostly learned how to run meetings and pretend I understood what architects were talking about.",
        bullets: [
          "Supported software projects totaling €3M, 100% on-time delivery",
          "Coordinated with architects, product owners, leadership",
          'Learned that "enterprise" means "10 meetings before anything gets done"'
        ],
        learned: "Big companies move slow but they move. Also, coffee is the real project management tool."
      },
      {
        type: "job",
        id: "relex-support",
        filename: "RELEX_Support_Analyst.txt",
        icon: "💼",
        size: "18KB",
        date: "10/01/2024",
        title: "Application Support Analyst",
        company: "RELEX Solutions, Helsinki",
        period: "May 2023 - Oct 2024",
        description: "Started as Application Support Analyst fixing tickets. Part of my journey to Technical Consultant.",
        bullets: [
          "Resolved 1,000+ tickets while finishing bachelor's degree",
          "Learned enterprise software by breaking things and fixing them",
          "Worked this + AI Engineer job simultaneously"
        ],
        learned: null
      },
      {
        type: "edu",
        id: "metropolia-bachelor",
        filename: "Metropolia_Bachelor_IT.edu",
        icon: "🎓",
        size: "2MB",
        date: "05/24/2024",
        title: "Bachelor of Engineering - IT",
        company: "Metropolia University of Applied Sciences",
        period: "Aug 2020 – May 2024",
        description: "GPA: 4.13/5 | Thesis: 5/5 (highest grade)\n\nWorked 2 full-time jobs while studying. Built some products. Published some papers. Mostly just didn't sleep much.",
        bullets: [],
        learned: "Deadlines are suggestions. You need to do stuff outside school."
      }
    ]
  },
  {
    year: "2023-2024",
    label: "(2 JOBS + SCHOOL) ⚠️",
    items: [
      {
        type: "job",
        id: "relex-support-2",
        filename: "RELEX_Support_Analyst.txt",
        icon: "💼",
        size: "18KB",
        date: "10/01/2024",
        title: "Application Support Analyst",
        company: "RELEX Solutions, Helsinki",
        period: "May 2023 - Oct 2024",
        description: "Continued fixing tickets and learning enterprise software.",
        bullets: [
          "Resolved 1,000+ tickets while finishing bachelor's degree",
          "Learned enterprise software by breaking things and fixing them"
        ],
        learned: null
      },
      {
        type: "job",
        id: "metropolia-junior-ai",
        filename: "Metropolia_Junior_AI.txt",
        icon: "💼",
        size: "15KB",
        date: "12/20/2024",
        title: "Junior AI Engineer",
        company: "Metropolia University, Helsinki",
        period: "Oct 2023 - Dec 2024",
        description: "Started as Junior AI Engineer. Got promoted after shipping products people actually use.",
        bullets: [
          "Built AI Moodle plugin - now used by all university teachers",
          "Learned how to pitch ideas to faculty (harder than building the actual product)"
        ],
        learned: null
      },
      {
        type: "edu",
        id: "metropolia-bachelor-2",
        filename: "Metropolia_Bachelor_IT.edu",
        icon: "🎓",
        size: "2MB",
        date: "05/24/2024",
        title: "Bachelor of Engineering - IT",
        company: "Metropolia University",
        period: "Aug 2020 – May 2024",
        description: "Final year. GPA: 4.13/5",
        bullets: [],
        learned: null
      }
    ]
  },
  {
    year: "2024-2025",
    label: "(STILL 2 JOBS) ⚠️",
    items: [
      {
        type: "job",
        id: "relex-analyst",
        filename: "RELEX_Technical_Analyst.txt",
        icon: "💼",
        size: "20KB",
        date: "07/01/2025",
        title: "Technical Analyst",
        company: "RELEX Solutions, Helsinki",
        period: "Oct 2024 - Jul 2025",
        description: "Got promoted. Started doing migrations and touching production systems.",
        bullets: [
          "Migrated client environments to Azure, reduced latency by 50%",
          "Resolved the weird bugs nobody else wanted to touch",
          "Got promoted because I documented everything"
        ],
        learned: null
      },
      {
        type: "job",
        id: "metropolia-ai",
        filename: "Metropolia_AI_Engineer.txt",
        icon: "💼",
        size: "22KB",
        date: "09/15/2025",
        title: "AI Engineer",
        company: "Metropolia University, Helsinki",
        period: "Jan 2025 - Sep 2025",
        description: "Got promoted after shipping products people actually use.",
        bullets: [
          "Built AI career guidance platform - 100+ students use it monthly",
          "Pitched idea, secured funding, owned full lifecycle",
          "Did all this while working full-time at RELEX"
        ],
        learned: "Getting users is easy. Getting budget approval takes forever."
      },
      {
        type: "edu",
        id: "bachelor-complete",
        filename: "Bachelor_COMPLETED.edu",
        icon: "✅",
        size: "2MB",
        date: "05/24/2024",
        title: "Bachelor of Engineering - IT",
        company: "Metropolia University",
        period: "Completed May 2024",
        description: "GPA: 4.13/5 | Thesis: 5/5 (highest grade)",
        bullets: [],
        learned: null
      }
    ]
  },
  {
    year: "2025-2026",
    items: [
      {
        type: "job",
        id: "relex-consultant",
        filename: "RELEX_Technical_Consultant.txt",
        icon: "💼",
        size: "24KB",
        date: "01/23/2026",
        title: "Technical Consultant",
        company: "RELEX Solutions, Helsinki",
        period: "Jul 2025 - Present",
        description: "Promoted twice total. Now I own integrations and train people.",
        bullets: [
          "Own 10+ production integrations across 3 enterprise clients",
          "Cut integration time by 30% by automating boring parts",
          "Train 5-10 people so I don't have to do everything myself"
        ],
        learned: 'Most "senior" work is just documenting what you did so others can do it too.'
      },
      {
        type: "edu",
        id: "aalto-msc",
        filename: "Aalto_MSc_Data_Science.edu",
        icon: "🎓",
        size: "4MB",
        date: "08/25/2025",
        title: "MSc Data Science",
        company: "Aalto University (EIT Digital)",
        period: "Aug 2025 – May 2027",
        description: "Full scholarship. Trying to figure out if I want to finish this or go all-in on startups. We'll see what happens after San Francisco.",
        bullets: [
          "Majors: ML & AI (Aalto) | Large-Scale Data Infrastructure (UPM Madrid)"
        ],
        learned: null
      }
    ]
  },
  {
    year: "2026-Present",
    label: "(2 JOBS AGAIN) ⚠️",
    items: [
      {
        type: "job",
        id: "relex-consultant-2",
        filename: "RELEX_Technical_Consultant.txt",
        icon: "💼",
        size: "24KB",
        date: "01/23/2026",
        title: "Technical Consultant",
        company: "RELEX Solutions, Helsinki",
        period: "Jul 2025 - Present",
        description: "Still here. Still owning integrations.",
        bullets: [
          "Own 10+ production integrations across 3 enterprise clients",
          "Cut integration time by 30% by automating boring parts"
        ],
        learned: null
      },
      {
        type: "job",
        id: "antler-scout",
        filename: "Antler_VC_Scout.txt",
        icon: "💼",
        size: "18KB",
        date: "01/23/2026",
        title: "VC Scout",
        company: "Antler, Remote",
        period: "Jan 2026 - May 2026",
        description: "Four months ago I knew nothing about startups. Now I evaluate 50+ founders monthly. Honestly? I'm learning what actually makes companies fundable vs just cool.",
        bullets: [
          "Evaluate early-stage founders for investment opportunities",
          "Support DD analysis, learn patterns of execution vs just talking",
          "Learning what makes companies fundable vs unfundable"
        ],
        learned: null
      },
      {
        type: "edu",
        id: "aalto-msc-2",
        filename: "Aalto_MSc_Data_Science.edu",
        icon: "🎓",
        size: "4MB",
        date: "08/25/2025",
        title: "MSc Data Science",
        company: "Aalto University",
        period: "Aug 2025 – May 2027",
        description: "In progress...",
        bullets: [],
        learned: null
      },
      {
        type: "special",
        id: "founder",
        filename: "Founder.exe",
        icon: "❓",
        size: "???",
        date: "LOADING...",
        title: "Founder",
        company: "TBD",
        period: "Coming Soon",
        description: null,
        bullets: [],
        learned: null
      }
    ]
  }
]

const ExperienceWindow = () => {
  const [selectedFile, setSelectedFile] = useState(null)
  const [showFounderDialog, setShowFounderDialog] = useState(false)

  const handleFileClick = (item) => {
    if (item.type === 'special' && item.id === 'founder') {
      setShowFounderDialog(true)
    } else {
      setSelectedFile(item)
    }
  }

  const renderFileContent = () => {
    if (!selectedFile) {
      return (
        <div className="file-placeholder">
          <p>👆 Click a file to view details</p>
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
          {selectedFile.type === 'readme' ? (
            <>
              <div className="file-title">{selectedFile.title}</div>
              <p className="file-description readme-content">{selectedFile.description}</p>
            </>
          ) : (
            <>
              <div className="file-title">{selectedFile.title}</div>
              {selectedFile.company && <div className="file-company">{selectedFile.company}</div>}
              {selectedFile.period && <div className="file-period">{selectedFile.period}</div>}

              {selectedFile.description && (
                <p className="file-description">{selectedFile.description}</p>
              )}

              {selectedFile.bullets && selectedFile.bullets.length > 0 && (
                <ul className="file-bullets">
                  {selectedFile.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {selectedFile.learned && (
                <div className="file-learned">
                  <strong>What I learned:</strong> {selectedFile.learned}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="window-content-experience explorer-mode">
      <WindowBackground type="image" src="/resources/background.jpg" />
      <div className="explorer-container">
        <div className="explorer-tree">
          <div className="tree-root">
            <span className="tree-icon">📁</span> Career
          </div>

          {/* README.txt at root level */}
          <div
            className={`tree-file readme-file ${selectedFile?.id === 'readme' ? 'selected' : ''}`}
            onClick={() => handleFileClick(readmeFile)}
          >
            <span className="tree-icon">{readmeFile.icon}</span>
            <span className="tree-filename">{readmeFile.filename}</span>
            <span className="tree-file-meta">
              <span>{readmeFile.size}</span>
              <span>{readmeFile.date}</span>
            </span>
          </div>

          {careerData.map((folder) => (
            <div key={folder.year} className="tree-folder">
              <div className="tree-folder-header">
                <span className="tree-icon">📁</span>
                <span className="tree-folder-name">
                  {folder.year} {folder.label && <span className="folder-label">{folder.label}</span>}
                </span>
              </div>
              <div className="tree-folder-items">
                {folder.items.map((item) => (
                  <div
                    key={`${folder.year}-${item.id}`}
                    className={`tree-file ${selectedFile?.id === item.id ? 'selected' : ''}`}
                    onClick={() => handleFileClick(item)}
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
          ))}
        </div>

        <div className="explorer-content">
          {renderFileContent()}
        </div>
      </div>

      <div className="career-stats">
        <span>📊 Jobs: 6</span>
        <span className="stats-separator">|</span>
        <span>📈 Promotions: 3</span>
        <span className="stats-separator">|</span>
        <span>⚡ Max simultaneous: 2</span>
        <span className="stats-separator">|</span>
        <span>⏰ Years overlapping: 3</span>
        <span className="stats-separator">|</span>
        <span>☕ Coffee: ∞</span>
      </div>

      {showFounderDialog && (
        <div className="dialog-overlay" onClick={() => setShowFounderDialog(false)}>
          <div className="system-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="dialog-titlebar">
              <span>⚠️ Founder.exe</span>
              <button className="dialog-close" onClick={() => setShowFounderDialog(false)}>✕</button>
            </div>
            <div className="dialog-content">
              <p className="dialog-loading-text">Loading startup mode...</p>
              <div className="dialog-loading-bar">
                <div className="loading-progress" style={{width: '45%'}}></div>
              </div>
              <p className="dialog-loading-percent">45%</p>

              <p className="dialog-text">Requirements:</p>
              <ul className="dialog-checklist">
                <li>✅ Completing SILTA (March 2026)</li>
                <li>⏳ Right cofounder</li>
                <li>⏳ Right idea</li>
                <li>⏳ All-in commitment</li>
              </ul>
            </div>
            <div className="dialog-buttons">
              <button className="dialog-btn" onClick={() => setShowFounderDialog(false)}>OK</button>
              <button className="dialog-btn" onClick={() => setShowFounderDialog(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ExperienceWindow
