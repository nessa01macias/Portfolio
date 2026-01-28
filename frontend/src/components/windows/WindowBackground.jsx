const WindowBackground = ({ type = 'video', src = '/background.mp4' }) => {
  if (type === 'video') {
    return (
      <div className="window-bg-container">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="window-bg-video"
        >
          <source src={src} type="video/mp4" />
        </video>
      </div>
    )
  }
  
  return (
    <div className="window-bg-container">
      <img 
        src={src} 
        alt="Window background"
        className="window-bg-image"
      />
    </div>
  )
}

export default WindowBackground

