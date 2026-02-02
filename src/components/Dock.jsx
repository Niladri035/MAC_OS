import React from 'react'
import './Dock.scss'
const Dock = ({ windowsState, setWindowsState }) => {
  return (
    <footer className='dock'>
        <div className={`icon github ${windowsState.github.open ? 'active' : ''}`} onClick={() => setWindowsState(prev => {
          const current = prev.github;
          if (current.open && !current.minimized) {
            return { ...prev, github: { ...current, minimized: true } };
          } else if (current.open && current.minimized) {
            return { ...prev, github: { ...current, minimized: false } };
          } else {
            return { ...prev, github: { open: true, minimized: false } };
          }
        })}>
            <img src="/doc-icon/github.svg" alt='github icon'  />
          </div>
        <div className={`icon note ${windowsState.note.open ? 'active' : ''}`} onClick={() => setWindowsState(prev => {
          const current = prev.note;
          if (current.open && !current.minimized) {
            return { ...prev, note: { ...current, minimized: true } };
          } else if (current.open && current.minimized) {
            return { ...prev, note: { ...current, minimized: false } };
          } else {
            return { ...prev, note: { open: true, minimized: false } };
          }
        })}>
            <img src="/doc-icon/note.svg"  alt='note icon'/>
        </div>
        <div className={`icon pdf ${windowsState.resume.open ? 'active' : ''}`} onClick={() => setWindowsState(prev => {
          const current = prev.resume;
          if (current.open && !current.minimized) {
            return { ...prev, resume: { ...current, minimized: true } };
          } else if (current.open && current.minimized) {
            return { ...prev, resume: { ...current, minimized: false } };
          } else {
            return { ...prev, resume: { open: true, minimized: false } };
          }
        })}>
            <img src="/doc-icon/pdf.svg"  alt='pdf icon'/>
        </div>
        <div className={`icon calender ${windowsState.calendar.open ? 'active' : ''}`} onClick={() => setWindowsState(prev => ({ ...prev, calendar: { ...prev.calendar, open: !prev.calendar.open } })) }>
                <img src="/doc-icon/calender.svg"  alt='calender icon'/>
        </div>
        <div className={`icon spotify ${windowsState.spotify.open ? 'active' : ''}`} onClick={() => setWindowsState(prev => {
          const current = prev.spotify;
          if (current.open && !current.minimized) {
            return { ...prev, spotify: { ...current, minimized: true } };
          } else if (current.open && current.minimized) {
            return { ...prev, spotify: { open: true, minimized: false } };
          } else {
            return { ...prev, spotify: { open: true, minimized: false } };
          }
        })}>
            <img src="/doc-icon/spotify.svg"  alt='spotify icon'/>
        </div>
        <div className={`icon link ${windowsState.link.open ? 'active' : ''}`} onClick={() => setWindowsState(prev => {
          const current = prev.link;
          if (current.open && !current.minimized) {
            return { ...prev, link: { ...current, minimized: true } };
          } else if (current.open && current.minimized) {
            return { ...prev, link: { ...current, minimized: false } };
          } else {
            return { ...prev, link: { open: true, minimized: false } };
          }
        })}>
            <img src="/doc-icon/link.svg"  alt='link icon'/>
        </div>
        <div className={`icon mail ${windowsState.mail.open ? 'active' : ''}`} onClick={() => setWindowsState(prev => {
          const current = prev.mail;
          if (current.open && !current.minimized) {
            return { ...prev, mail: { ...current, minimized: true } };
          } else if (current.open && current.minimized) {
            return { ...prev, mail: { ...current, minimized: false } };
          } else {
            return { ...prev, mail: { open: true, minimized: false } };
          }
        })}>
            <img src="/doc-icon/mail.svg"  alt='mail icon'/>
        </div>
        <div className={`icon cli ${windowsState.cli.open ? 'active' : ''}`} onClick={() => setWindowsState(prev => {
          const current = prev.cli;
          if (current.open && !current.minimized) {
            return { ...prev, cli: { ...current, minimized: true } };
          } else if (current.open && current.minimized) {
            return { ...prev, cli: { ...current, minimized: false } };
          } else {
            return { ...prev, cli: { open: true, minimized: false } };
          }
        })}>
            <img src="/doc-icon/cli.svg"  alt='cli icon'/>
        </div>
    </footer>
  )
}

export default Dock