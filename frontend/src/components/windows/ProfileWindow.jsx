import './WindowContent.css'

const ProfileWindow = () => {
  return (
    <div className="window-content-profile">
      <div className="profile-header">
        <div className="profile-image-container">
          <img 
            src="/profile.jpg" 
            alt="Melany Macías" 
            className="profile-image"
          />
        </div>
        <div className="profile-info">
          <h1 className="profile-name">Melany Macías</h1>
          <p className="profile-title">Scout at Antler • Building AI products • Always shipping</p>
          <p className="profile-email">nessa01macias@gmail.com</p>
        </div>
      </div>
      
      <div className="profile-description">
        <p>
          Moved to Finland at 20 with nothing. Worked 2 full-time jobs while publishing 4 papers 
          and supporting my family. Won Europe's largest hackathon. Selected as 1 of 7 founders 
          from Finland for Silicon Valley accelerator.
        </p>
        <p>
          Currently: VC Scout at Antler, evaluating early-stage founders. MSc Data Science at 
          Aalto University. Heading to San Francisco in March.
        </p>
        <p>
          <strong>Currently:</strong> Scouting for Antler • Preparing for SILTA SF • Building in public
        </p>
        <p>
          Double-click any icon on the desktop to explore different sections.
        </p>
      </div>

      <div className="profile-socials">
        <h3>Connect</h3>
        <div className="social-links">
          <a href="https://linkedin.com/in/melanymacias" target="_blank" rel="noopener noreferrer" className="social-link">LinkedIn</a>
          <a href="https://scholar.google.com" target="_blank" rel="noopener noreferrer" className="social-link">Google Scholar</a>
          <a href="https://github.com/nessa01macias" target="_blank" rel="noopener noreferrer" className="social-link">GitHub</a>
          <a href="https://huggingface.co/nessa01macias" target="_blank" rel="noopener noreferrer" className="social-link">HuggingFace</a>
          <a href="https://lenguistiq.com" target="_blank" rel="noopener noreferrer" className="social-link">Lenguistiq.com</a>
        </div>
      </div>

      <div className="profile-status">
        <span className="status-badge">🚀 Building in public</span>
      </div>
    </div>
  )
}

export default ProfileWindow
