import React, { useEffect,useState } from 'react'
import MacWindow from './MacWindow'
import "./note.scss"


const Note = ({ windowName, setWindowsState }) => {

    const [ text, setText ] = useState('')

    useEffect(() => {
        fetch("/Note.txt")
            .then(res => res.text())
            .then(text => setText(text))
    }, [])

    return (
        <MacWindow windowName={windowName} setWindowsState={setWindowsState} >
            <div className="note-window">
                <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>{text || 'Loading...'}</pre>
            </div>
        </MacWindow>
    )
}

export default Note