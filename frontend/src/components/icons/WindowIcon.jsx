const WindowIcon = ({ className = "" }) => {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      <line x1="2" y1="5" x2="14" y2="5" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  )
}

export default WindowIcon


