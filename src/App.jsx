import { useState } from 'react'
import "./app.scss"
import Dock from './components/Dock'
import Nav from './components/Nav'
import GitHub from './components/windows/GitHub'
import Note from './components/windows/Note'
import Resume from './components/windows/Resume'
import Spotify from './components/windows/Spotify'
import Cli from './components/windows/Cli'
import Link from './components/windows/Link'
import Mail from './components/windows/Mail'
import Calendar from './components/windows/Calendar'




function App() {

  const [windowsState, setWindowsState] = useState({
    github: { open: false, minimized: false },
    note: { open: false, minimized: false },
    resume: { open: false, minimized: false },
    spotify: { open: false, minimized: false },
    cli: { open: false, minimized: false },
    link: { open: false, minimized: false },
    mail: { open: false, minimized: false },
    calendar: { open: false, minimized: false }
  })

  const [zIndices, setZIndices] = useState({
    github: 1,
    note: 2,
    resume: 3,
    spotify: 4,
    cli: 5,
    link: 6,
    mail: 7,
    calendar: 8
  })

  const bringToFront = (windowName) => {
    setZIndices(prev => {
      const maxZ = Math.max(...Object.values(prev))
      return { ...prev, [windowName]: maxZ + 1 }
    })
  }
  
  return (
    <main>
      <Nav />
      <Dock windowsState={windowsState} setWindowsState={setWindowsState} />
      { windowsState.github.open && !windowsState.github.minimized && <GitHub windowName="github" setWindowsState={setWindowsState} zIndex={zIndices.github} onFocus={() => bringToFront('github')} />}
      { windowsState.note.open && !windowsState.note.minimized && <Note windowName="note" setWindowsState={setWindowsState} zIndex={zIndices.note} onFocus={() => bringToFront('note')} />}
      { windowsState.resume.open && !windowsState.resume.minimized && <Resume windowName="resume" setWindowsState={setWindowsState} zIndex={zIndices.resume} onFocus={() => bringToFront('resume')} />}
      { windowsState.spotify.open && !windowsState.spotify.minimized && <Spotify windowName="spotify" setWindowsState={setWindowsState} zIndex={zIndices.spotify} onFocus={() => bringToFront('spotify')} />}
      { windowsState.cli.open && !windowsState.cli.minimized && <Cli windowName="cli" setWindowsState={setWindowsState} zIndex={zIndices.cli} onFocus={() => bringToFront('cli')} />}
      { windowsState.link.open && !windowsState.link.minimized && <Link windowName="link" setWindowsState={setWindowsState} zIndex={zIndices.link} onFocus={() => bringToFront('link')} />}
      { windowsState.mail.open && !windowsState.mail.minimized && <Mail windowName="mail" setWindowsState={setWindowsState} zIndex={zIndices.mail} onFocus={() => bringToFront('mail')} />}
      { windowsState.calendar.open && !windowsState.calendar.minimized && <Calendar windowName="calendar" setWindowsState={setWindowsState} zIndex={zIndices.calendar} onFocus={() => bringToFront('calendar')} />}
    </main>
  )
}

export default App