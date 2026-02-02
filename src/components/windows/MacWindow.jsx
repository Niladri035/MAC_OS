import React, { useRef } from 'react'
import { Rnd } from 'react-rnd'
import Nav from '../Nav'
import Dock from '../Dock'
import "./window.scss"

const MacWindow = ({ children, width = "60vw", height = "60vh", windowName, setWindowsState, zIndex, onBringToFront, windowsState, setWindowsStateMain }) => {
    const rndRef = useRef(null);

    const getTitle = () => {
        switch (windowName) {
            case 'github': return 'GitHub Projects';
            case 'note': return 'Notes';
            case 'resume': return 'Resume';
            case 'spotify': return 'Spotify';
            case 'cli': return 'Terminal';
            case 'link': return 'Links';
            case 'mail': return 'Mail';
            case 'calendar': return 'Calendar';
            default: return 'Window';
        }
    };

    const getPosition = () => {
        switch (windowName) {
            case 'github': return { x: 100, y: 100 };
            case 'note': return { x: 200, y: 150 };
            case 'resume': return { x: 300, y: 200 };
            case 'spotify': return { x: 150, y: 250 };
            case 'cli': return { x: 250, y: 300 };
            case 'link': return { x: 350, y: 100 };
            case 'mail': return { x: 400, y: 150 };
            case 'calendar': return { x: 450, y: 200 };
            default: return { x: 300, y: 200 };
        }
    };

    const pos = getPosition();

    const handleMaximize = () => {
        if (rndRef.current) {
            rndRef.current.updateSize({
                width: window.innerWidth,
                height: window.innerHeight
            });
            rndRef.current.updatePosition({ x: 0, y: 0 });
        }
    };

    return (
        <Rnd
            ref={rndRef}
            default={{
                width: width,
                height: height,
                x: pos.x,
                y: pos.y
            }}
            dragHandleClassName=".nav"
        >
            <div className="window" onClick={onBringToFront} style={{ zIndex }}>
                <div className="nav">
                    <div className="dots">
                        <div
                          className="dot red"
                          onClick={() =>
                            setWindowsState(s => ({ ...s, [windowName]: false }))
                          }
                        />
                        <div
                          className="dot yellow"
                          onClick={() =>
                            setWindowsState(s => ({ ...s, [windowName]: { ...s[windowName], minimized: true } }))
                          }
                        />
                        <div className="dot green" onClick={handleMaximize} />
                      </div>

                    <div className="title"><p>{getTitle()}</p></div>

                </div>
                <div className="main-content">
                    {windowName === 'main' ? (
                        <div style={{width: '100%', height: '100%', position: 'relative'}}>
                            <Nav />
                            <Dock windowsState={windowsState} setWindowsState={setWindowsStateMain} />
                        </div>
                    ) : (
                        children
                    )}
                </div>
            </div>
        </Rnd>
    )
}

export default MacWindow