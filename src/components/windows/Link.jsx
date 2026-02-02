import React from 'react'
import MacWindow from './MacWindow'
import "./note.scss" // reuse note.scss or create link.scss

const Link = ({ windowName, setWindowsState }) => {
    return (
        <MacWindow windowName={windowName} setWindowsState={setWindowsState} >
            <div className="note-window">
                <h2>Useful Links</h2>
                <ul>
                    <li><a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                    <li><a href="https://reactjs.org" target="_blank" rel="noopener noreferrer">React Docs</a></li>
                    <li><a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer">Vite</a></li>
                </ul>
            </div>
        </MacWindow>
    )
}

export default Link