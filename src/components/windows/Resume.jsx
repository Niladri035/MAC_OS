import React from 'react'
import MacWindow from './MacWindow'
import "./resume.scss"

const Resume = ({ windowName, setWindowsState }) => {
    return (
        <MacWindow windowName={windowName} setWindowsState={setWindowsState} >
            <div className="resume-window">
                <embed src="/resume (1).pdf" frameborder="0" style={{ width: '100%', height: '100%' }}></embed>
            </div>
        </MacWindow>
    )
}

export default Resume