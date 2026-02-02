import React from 'react'
import MacWindow from './MacWindow'
import "./note.scss" // reuse note.scss

const Mail = ({ windowName, setWindowsState }) => {
    const emails = [
        { from: 'john@example.com', subject: 'Project Update', date: '2026-02-01' },
        { from: 'jane@example.com', subject: 'Meeting Reminder', date: '2026-01-30' },
        { from: 'boss@example.com', subject: 'Performance Review', date: '2026-01-28' }
    ];

    return (
        <MacWindow windowName={windowName} setWindowsState={setWindowsState} >
            <div className="note-window">
                <h2>Inbox</h2>
                <ul>
                    {emails.map((email, index) => (
                        <li key={index} style={{ marginBottom: '10px', borderBottom: '1px solid #ccc', paddingBottom: '5px' }}>
                            <strong>From:</strong> {email.from}<br />
                            <strong>Subject:</strong> {email.subject}<br />
                            <strong>Date:</strong> {email.date}
                        </li>
                    ))}
                </ul>
            </div>
        </MacWindow>
    )
}

export default Mail