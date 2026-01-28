import './WindowContent.css'

const SkillsWindow = () => {
  return (
    <div className="window-content-skills">
      <h2>Skills</h2>
      <div className="skills-container">
        <div className="skills-category">
          <h3>Technical Skills</h3>
          <div className="skills-subcategory">
            <strong>Languages:</strong>
            <div className="skills-list">
              <span className="skill-tag">Python</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">SQL</span>
              <span className="skill-tag">C#</span>
              <span className="skill-tag">PHP</span>
              <span className="skill-tag">R</span>
            </div>
          </div>
          <div className="skills-subcategory">
            <strong>ML/AI:</strong>
            <div className="skills-list">
              <span className="skill-tag">PyTorch</span>
              <span className="skill-tag">TensorFlow</span>
              <span className="skill-tag">Hugging Face Transformers</span>
              <span className="skill-tag">scikit-learn</span>
              <span className="skill-tag">Fine-tuning LLMs</span>
            </div>
          </div>
          <div className="skills-subcategory">
            <strong>Data Science:</strong>
            <div className="skills-list">
              <span className="skill-tag">Pandas</span>
              <span className="skill-tag">NumPy</span>
              <span className="skill-tag">K-Means clustering</span>
              <span className="skill-tag">NLP pipelines</span>
              <span className="skill-tag">BERT embeddings</span>
            </div>
          </div>
          <div className="skills-subcategory">
            <strong>Cloud/Infra:</strong>
            <div className="skills-list">
              <span className="skill-tag">Azure</span>
              <span className="skill-tag">Docker</span>
              <span className="skill-tag">REST APIs</span>
              <span className="skill-tag">SSIS ETL processes</span>
            </div>
          </div>
          <div className="skills-subcategory">
            <strong>Tools:</strong>
            <div className="skills-list">
              <span className="skill-tag">Git</span>
              <span className="skill-tag">Linux</span>
              <span className="skill-tag">Moodle</span>
              <span className="skill-tag">Datadog</span>
              <span className="skill-tag">Grafana</span>
            </div>
          </div>
        </div>

        <div className="skills-category">
          <h3>Research Skills</h3>
          <ul className="skills-research-list">
            <li>Published 4 peer-reviewed papers (2 as first author)</li>
            <li>Editor/Chairman at IWCLUL 2024</li>
            <li>Peer reviewer for Journal of DMDH</li>
            <li>Open-source contributor (HuggingFace)</li>
          </ul>
        </div>

        <div className="skills-category">
          <h3>What I'm learning now</h3>
          <ul className="skills-research-list">
            <li>How VCs evaluate startups (through Antler Scout role)</li>
            <li>What makes companies fundable vs unfundable</li>
            <li>How to monetize AI products (experimenting with Lenguistiq)</li>
            <li>How to pitch and tell founder stories</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default SkillsWindow
