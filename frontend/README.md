# Windows 95 Portfolio Website

A retro Windows 95/98-inspired portfolio website built with React and Vite. Features a nostalgic desktop environment with draggable windows, desktop icons, and an authentic retro aesthetic.

## Features

- 🖥️ **Windows 95/98 Desktop Simulation** - Complete with desktop icons, taskbar, and window management
- ⏳ **Loading Screen** - Black terminal-style loading screen on initial load
- 🪟 **Draggable Windows** - Click and drag windows around the desktop
- 📁 **Desktop Icons** - Double-click icons to open different sections of your CV
- 📋 **CV Sections** - About, Experience, Projects, Skills, and Contact windows
- 🎨 **Authentic Styling** - Windows 95/98 aesthetic with proper borders, gradients, and colors

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Desktop.jsx          # Main desktop component
│   │   ├── DesktopIcon.jsx      # Desktop icon component
│   │   ├── Window.jsx           # Reusable window component
│   │   ├── Taskbar.jsx          # Windows taskbar
│   │   ├── LoadingScreen.jsx    # Initial loading screen
│   │   └── windows/             # CV section windows
│   │       ├── ProfileWindow.jsx
│   │       ├── AboutWindow.jsx
│   │       ├── ExperienceWindow.jsx
│   │       ├── ProjectsWindow.jsx
│   │       ├── SkillsWindow.jsx
│   │       └── ContactWindow.jsx
│   ├── App.jsx                  # Main app component
│   └── main.jsx                 # Entry point
```

## Customization

### Update Your Information

1. **Profile Window** (`src/components/windows/ProfileWindow.jsx`):
   - Update name, title, email, and social links
   - Add your profile picture (replace the placeholder)

2. **About Window** (`src/components/windows/AboutWindow.jsx`):
   - Update the about section with your personal information

3. **Experience Window** (`src/components/windows/ExperienceWindow.jsx`):
   - Add your work experience entries

4. **Projects Window** (`src/components/windows/ProjectsWindow.jsx`):
   - Add your featured projects

5. **Skills Window** (`src/components/windows/SkillsWindow.jsx`):
   - Update your skills and technologies

6. **Contact Window** (`src/components/windows/ContactWindow.jsx`):
   - Update contact information and form handling

### Styling

- Windows 95/98 styling is in `src/components/Window.css`
- Desktop styling is in `src/components/Desktop.css`
- Content styling is in `src/components/windows/WindowContent.css`

### Desktop Icons

Edit the `desktopIcons` array in `src/components/Desktop.jsx` to add, remove, or modify desktop icons.

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Technologies Used

- React 18
- JavaScript
- Vite
- CSS3 (Windows 95/98 styling)

## License

MIT

