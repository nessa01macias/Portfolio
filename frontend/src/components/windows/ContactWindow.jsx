import './WindowContent.css'
import WindowBackground from './WindowBackground'

const ContactWindow = () => {
  const email = 'nessa01macias@gmail.com'
  const subject = 'Intro — [firm] / [name]'
  const body = `Hi Melany,

I saw your portfolio. Interested in chatting about ___. Are you free ___?

— [name]`
  const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  const calendlyUrl = 'https://calendly.com/nessa01macias/30min'

  return (
    <div className="window-content-contact">
      <WindowBackground type="image" src="/resources/background.jpg" />
      <h2>Contact</h2>
      <div className="contact-content">
        <p className="contact-intro">
          Fastest way to reach me: email. If you'd like a call, grab a slot.
        </p>

        <div className="contact-cta">
          <a href={`mailto:${email}`} className="windows-button contact-cta-button">Email Melany</a>
          <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="windows-button contact-cta-button">Schedule a Call</a>
        </div>

        <div className="message-box">
          <div className="message-box-title">New Message</div>
          <div className="message-box-content">
            <div className="message-field"><strong>To:</strong> {email}</div>
            <div className="message-field"><strong>Subject:</strong> {subject}</div>
            <div className="message-body">
              Hi Melany, I saw your portfolio. Interested in chatting about ___. Are you free ___?
            </div>
            <a href={mailtoLink} className="windows-button contact-cta-button">Open Email Draft</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactWindow
