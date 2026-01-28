import { useState } from 'react'
import './WindowContent.css'
import WindowBackground from './WindowBackground'

const publicationsFolder = {
  type: "folder",
  id: "publications",
  filename: "Publications",
  icon: "📁",
  title: "Published Research Papers",
  subtitle: "4 Peer-Reviewed Papers",
  items: [
    {
      title: "Empowering Teachers with LLM Tools",
      venue: "NLP4DH 2024",
      note: "Sustainability education platform"
    },
    {
      title: "Predicting SDGs Using Course Descriptions",
      venue: "Journal of DMDH 2024",
      note: "F1-score: 0.786"
    },
    {
      title: "Scaling Sustainability Predictions (EN→FI)",
      venue: "IWCLUL 2024",
      note: "F1-score: 0.843"
    },
    {
      title: "Breaking Down Finnish Compounds Dataset",
      venue: "IWCLUL 2024 (Lightning)",
      note: "Dataset for Finnish NLP"
    }
  ],
  link: "https://scholar.google.com/citations?user=r7fp5OEAAAAJ&hl=en&authuser=1",
  linkText: "View on Google Scholar"
}

const openSourceFolder = {
  type: "folder",
  id: "opensource",
  filename: "Open_Source",
  icon: "📁",
  title: "Open-Source Contributions",
  subtitle: "Datasets and Models on HuggingFace",
  description: "Published 5 fine-tuned LLM models and 2 datasets that other researchers actually use:",
  datasets: [
    {
      name: "Finnish Compound Words Dataset",
      stats: "1.65k views, 4 downloads",
      description: "Decomposes Finnish compound words for NLP applications"
    },
    {
      name: "Sustainability Q&A Dataset",
      stats: "9.47k views, 3 downloads",
      description: "9,470 Q&A pairs for sustainability education"
    }
  ],
  models: "5 fine-tuned models (Llama 3-8B, Gemma 2B/7B, Phi-2) for sustainability-related question answering",
  total: "Total: 11k+ views across all contributions",
  link: "https://huggingface.co/nessa01macias",
  linkText: "View on HuggingFace"
}

const academicData = [
  {
    type: "folder-ref",
    id: "publications-ref",
    filename: "Publications",
    icon: "📁",
    size: "",
    date: "",
    refId: "publications"
  },
  {
    type: "file",
    id: "thesis",
    filename: "Thesis_LLM_Finetuning.pdf",
    icon: "📄",
    size: "4.2MB",
    date: "05/24/2024",
    title: "Bachelor's Thesis",
    subtitle: "Metropolia University of Applied Sciences | 2024",
    award: "Grade: 5/5 (highest grade possible)",
    fullTitle: "Finetuning and Improving Prediction Results of LLMs Using Synthetic Data",
    description: "Generated 9,470 Q&A pairs using Mistral 7B, fine-tuned multiple LLMs (Llama 3-8B, Gemma 2B/7B, Phi-2), achieved 25% improvement in chatbot accuracy.",
    impact: "This work became the foundation for the AI Sustainability Platform now serving 100+ students monthly.",
    tech: "Python, PyTorch, HuggingFace Transformers, Mistral, BLEU/ROUGE/METEOR metrics",
    link: "https://www.theseus.fi/handle/10024/860931",
    linkText: "Read Thesis"
  },
  {
    type: "folder-ref",
    id: "opensource-ref",
    filename: "Open_Source",
    icon: "📁",
    size: "",
    date: "",
    refId: "opensource"
  },
  {
    type: "file",
    id: "editor",
    filename: "Editor_IWCLUL_2024.txt",
    icon: "🏆",
    size: "8KB",
    date: "03/15/2024",
    title: "Editor & Chairman",
    subtitle: "IWCLUL 2024",
    fullTitle: "International Workshop on Computational Linguistics for Uralic Languages",
    description: "Invited to serve as Editor and Chairman for the 9th International Workshop on Computational Linguistics for Uralic Languages.",
    bullets: [
      "Edited proceedings for the workshop",
      "Reviewed submissions from researchers worldwide",
      "Helped organize the academic program"
    ],
    note: "This workshop focuses on computational approaches to Uralic languages (Finnish, Estonian, Hungarian, etc.)",
    link: "https://aclanthology.org/volumes/2024.iwclul-1/",
    linkText: "View Conference Proceedings"
  }
]

const publicationFiles = [
  {
    type: "pub",
    id: "pub1",
    filename: "Empowering_Teachers_LLM.pdf",
    icon: "📄",
    size: "1.2MB",
    date: "10/15/2024",
    parentFolder: "publications"
  },
  {
    type: "pub",
    id: "pub2",
    filename: "Predicting_SDGs.pdf",
    icon: "📄",
    size: "980KB",
    date: "09/20/2024",
    parentFolder: "publications"
  },
  {
    type: "pub",
    id: "pub3",
    filename: "Scaling_Sustainability_Finnish.pdf",
    icon: "📄",
    size: "1.1MB",
    date: "03/10/2024",
    parentFolder: "publications"
  },
  {
    type: "pub",
    id: "pub4",
    filename: "Finnish_Compounds_Dataset.pdf",
    icon: "📄",
    size: "850KB",
    date: "03/10/2024",
    parentFolder: "publications"
  }
]

const openSourceFiles = [
  {
    type: "dataset",
    id: "ds1",
    filename: "Finnish_Compound_Dataset",
    icon: "💾",
    size: "2.3MB",
    date: "03/10/2024",
    parentFolder: "opensource"
  },
  {
    type: "dataset",
    id: "ds2",
    filename: "Sustainability_QA_Dataset",
    icon: "💾",
    size: "15MB",
    date: "05/20/2024",
    parentFolder: "opensource"
  },
  {
    type: "models",
    id: "models",
    filename: "5_Finetuned_Models",
    icon: "🤖",
    size: "8GB+",
    date: "05/24/2024",
    parentFolder: "opensource"
  }
]

const AcademicWindow = () => {
  const [selectedItem, setSelectedItem] = useState(null)
  const [expandedFolders, setExpandedFolders] = useState(['publications', 'opensource'])

  const toggleFolder = (folderId) => {
    setExpandedFolders(prev =>
      prev.includes(folderId)
        ? prev.filter(id => id !== folderId)
        : [...prev, folderId]
    )
  }

  const handleItemClick = (item) => {
    if (item.type === 'folder-ref') {
      // Show folder content
      if (item.refId === 'publications') {
        setSelectedItem(publicationsFolder)
      } else if (item.refId === 'opensource') {
        setSelectedItem(openSourceFolder)
      }
    } else if (item.type === 'pub') {
      // Show the publications folder info
      setSelectedItem(publicationsFolder)
    } else if (item.type === 'dataset' || item.type === 'models') {
      // Show open source folder info
      setSelectedItem(openSourceFolder)
    } else {
      setSelectedItem(item)
    }
  }

  const renderFileContent = () => {
    if (!selectedItem) {
      return (
        <div className="file-placeholder">
          <p>👆 Click a file or folder to view details</p>
        </div>
      )
    }

    // Publications folder
    if (selectedItem.id === 'publications') {
      return (
        <div className="file-viewer">
          <div className="file-viewer-header">
            <span className="file-viewer-icon">📁</span>
            <span className="file-viewer-filename">Publications</span>
          </div>
          <div className="file-viewer-content">
            <div className="file-title">📚 {selectedItem.title}</div>
            <div className="file-period">{selectedItem.subtitle}</div>

            <div className="publication-list-simple">
              {selectedItem.items.map((pub, idx) => (
                <div key={idx} className="pub-item-simple">
                  <div className="pub-header">📄 Paper {idx + 1}: {pub.title}</div>
                  <div className="pub-meta">{pub.venue} | {pub.note}</div>
                </div>
              ))}
            </div>

            <a
              href={selectedItem.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-btn"
            >
              [View on Google Scholar →]
            </a>
          </div>
        </div>
      )
    }

    // Open Source folder
    if (selectedItem.id === 'opensource') {
      return (
        <div className="file-viewer">
          <div className="file-viewer-header">
            <span className="file-viewer-icon">📁</span>
            <span className="file-viewer-filename">Open_Source</span>
          </div>
          <div className="file-viewer-content">
            <div className="file-title">💾 {selectedItem.title}</div>
            <div className="file-period">{selectedItem.subtitle}</div>
            <p className="file-description">{selectedItem.description}</p>

            <div className="opensource-section">
              <strong>Datasets:</strong>
              <ul className="file-bullets">
                {selectedItem.datasets.map((ds, idx) => (
                  <li key={idx}>
                    <strong>{ds.name}</strong> ({ds.stats})<br />
                    <span className="ds-desc">{ds.description}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="opensource-section">
              <strong>Models:</strong>
              <p>{selectedItem.models}</p>
            </div>

            <p className="opensource-total">{selectedItem.total}</p>

            <a
              href={selectedItem.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-btn"
            >
              [{selectedItem.linkText} →]
            </a>
          </div>
        </div>
      )
    }

    // Regular file (thesis, editor)
    return (
      <div className="file-viewer">
        <div className="file-viewer-header">
          <span className="file-viewer-icon">{selectedItem.icon}</span>
          <span className="file-viewer-filename">{selectedItem.filename}</span>
        </div>
        <div className="file-viewer-content">
          <div className="file-title">{selectedItem.title}</div>
          <div className="file-period">{selectedItem.subtitle}</div>

          {selectedItem.award && (
            <div className="file-company"><strong>{selectedItem.award}</strong></div>
          )}

          {selectedItem.fullTitle && (
            <div className="thesis-full-title">"{selectedItem.fullTitle}"</div>
          )}

          {selectedItem.description && (
            <p className="file-description">{selectedItem.description}</p>
          )}

          {selectedItem.impact && (
            <div className="file-learned">
              <strong>Impact:</strong> {selectedItem.impact}
            </div>
          )}

          {selectedItem.bullets && selectedItem.bullets.length > 0 && (
            <ul className="file-bullets">
              {selectedItem.bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          )}

          {selectedItem.note && (
            <p className="academic-note">{selectedItem.note}</p>
          )}

          {selectedItem.tech && (
            <div className="project-tech-stack">
              <strong>Tech:</strong> {selectedItem.tech}
            </div>
          )}

          {selectedItem.link && (
            <a
              href={selectedItem.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-btn"
            >
              [{selectedItem.linkText} →]
            </a>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="window-content-academic explorer-mode">
      <WindowBackground type="image" src="/resources/background.jpg" />
      <div className="explorer-container">
        <div className="explorer-tree">
          <div className="tree-root">
            <span className="tree-icon">📁</span> Academic
          </div>

          {/* Publications folder */}
          <div className="tree-folder">
            <div
              className="tree-folder-header clickable"
              onClick={() => {
                toggleFolder('publications')
                handleItemClick({ type: 'folder-ref', refId: 'publications' })
              }}
            >
              <span className="tree-icon">
                {expandedFolders.includes('publications') ? '📂' : '📁'}
              </span>
              <span className="tree-folder-name">Publications</span>
            </div>
            {expandedFolders.includes('publications') && (
              <div className="tree-folder-items">
                {publicationFiles.map((item) => (
                  <div
                    key={item.id}
                    className={`tree-file ${selectedItem?.id === 'publications' ? 'selected' : ''}`}
                    onClick={() => handleItemClick(item)}
                  >
                    <span className="tree-icon">{item.icon}</span>
                    <span className="tree-filename">{item.filename}</span>
                    <span className="tree-file-meta">
                      <span>{item.size}</span>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Thesis file */}
          <div
            className={`tree-file ${selectedItem?.id === 'thesis' ? 'selected' : ''}`}
            style={{ marginLeft: '8px' }}
            onClick={() => handleItemClick(academicData[1])}
          >
            <span className="tree-icon">📄</span>
            <span className="tree-filename">Thesis_LLM_Finetuning.pdf</span>
            <span className="tree-file-meta">
              <span>4.2MB</span>
            </span>
          </div>

          {/* Open Source folder */}
          <div className="tree-folder">
            <div
              className="tree-folder-header clickable"
              onClick={() => {
                toggleFolder('opensource')
                handleItemClick({ type: 'folder-ref', refId: 'opensource' })
              }}
            >
              <span className="tree-icon">
                {expandedFolders.includes('opensource') ? '📂' : '📁'}
              </span>
              <span className="tree-folder-name">Open_Source</span>
            </div>
            {expandedFolders.includes('opensource') && (
              <div className="tree-folder-items">
                {openSourceFiles.map((item) => (
                  <div
                    key={item.id}
                    className={`tree-file ${selectedItem?.id === 'opensource' ? 'selected' : ''}`}
                    onClick={() => handleItemClick(item)}
                  >
                    <span className="tree-icon">{item.icon}</span>
                    <span className="tree-filename">{item.filename}</span>
                    <span className="tree-file-meta">
                      <span>{item.size}</span>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Editor file */}
          <div
            className={`tree-file ${selectedItem?.id === 'editor' ? 'selected' : ''}`}
            style={{ marginLeft: '8px' }}
            onClick={() => handleItemClick(academicData[3])}
          >
            <span className="tree-icon">🏆</span>
            <span className="tree-filename">Editor_IWCLUL_2024.txt</span>
            <span className="tree-file-meta">
              <span>8KB</span>
            </span>
          </div>
        </div>

        <div className="explorer-content">
          {renderFileContent()}
        </div>
      </div>

      <div className="career-stats">
        <span>📚 Papers: 4</span>
        <span className="stats-separator">|</span>
        <span>🎓 Thesis Grade: 5/5</span>
        <span className="stats-separator">|</span>
        <span>💾 HuggingFace Views: 11k+</span>
        <span className="stats-separator">|</span>
        <span>🤖 Models Published: 5</span>
      </div>
    </div>
  )
}

export default AcademicWindow
