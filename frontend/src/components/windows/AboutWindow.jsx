import './WindowContent.css'
import WindowBackground from './WindowBackground'

const AboutWindow = () => {
  return (
    <div className="window-content-about properties-style">
      <WindowBackground type="image" src="/resources/background.jpg" />
      <div className="properties-tabs">
        <div className="properties-tab active">General</div>
        <div className="properties-tab">Profile</div>
        <div className="properties-tab">Contact</div>
      </div>

      <div className="properties-content">
        <div className="properties-header">
          <div className="properties-avatar">
            <img src="/profile.jpg" alt="Melany Macías" />
          </div>
          <div className="properties-info">
            <div className="properties-field">
              <label>User Name:</label>
              <div className="properties-value">Melany Macías</div>
            </div>
            <div className="properties-field">
              <label>Role:</label>
              <div className="properties-value">Founder / SWE / Data Science</div>
            </div>
            <div className="properties-field">
              <label>Status:</label>
              <div className="properties-value">
                <span className="status-active">● Active</span>
              </div>
            </div>
          </div>
        </div>

        <div className="properties-section">
          <div className="properties-group">
            <div className="properties-group-title">Current Project</div>
            <div className="properties-group-content">
              AI infrastructure for developers
            </div>
          </div>

          <div className="properties-group">
            <div className="properties-group-title">Location</div>
            <div className="properties-group-content">
              Helsinki → San Francisco (March 2026)
            </div>
          </div>
        </div>

        <div className="properties-section">
          <div className="properties-group">
            <div className="properties-group-title">Achievements</div>
            <div className="properties-checkboxes">
              <div className="properties-checkbox">
                <span className="checkbox-checked">☑</span> VC Scout @ Antler
              </div>
              <div className="properties-checkbox">
                <span className="checkbox-checked">☑</span> Worked 2 full-time jobs + promoted at both simultaneously during bachelor's
              </div>
              <div className="properties-checkbox">
                <span className="checkbox-checked">☑</span> Aalto Founder Sprint (Cohort 1.0)
              </div>
              <div className="properties-checkbox">
                <span className="checkbox-checked">☑</span> 4 papers published (peer-reviewed)
              </div>
              <div className="properties-checkbox">
                <span className="checkbox-checked">☑</span> 2 products shipped (120+ users)
              </div>
            </div>
          </div>
        </div>

        <div className="properties-buttons">
          <a href="mailto:nessa01macias@gmail.com" className="properties-button">
            Email
          </a>
          <a href="https://calendly.com/nessa01macias/30min" target="_blank" rel="noopener noreferrer" className="properties-button">
            Schedule Call
          </a>
        </div>
      </div>
    </div>
  )
}

export default AboutWindow
