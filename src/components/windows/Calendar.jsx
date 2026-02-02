import React from 'react'
import MacWindow from './MacWindow'
import Draggable from 'react-draggable'
import "./note.scss" // reuse note.scss

const Calendar = ({ windowName, setWindowsState }) => {
    const events = [
        { date: '2026-02-01', event: 'Project Deadline' },
        { date: '2026-02-15', event: 'Meeting with Team' },
        { date: '2026-03-01', event: 'Portfolio Review' }
    ];

    return (
        <MacWindow windowName={windowName} setWindowsState={setWindowsState} >
            <div className="note-window">
                <h2>Calendar</h2>
                <ul>
                    {events.map((item, index) => (
                        <li key={index} style={{ marginBottom: '10px', borderBottom: '1px solid #ccc', paddingBottom: '5px' }}>
                            <strong>{item.date}:</strong> {item.event}
                        </li>
                    ))}
                </ul>
            </div>
        </MacWindow>
    )
}

export default Calendar