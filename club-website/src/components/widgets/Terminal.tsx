import React, { useEffect, useState } from 'react';

const states = [
    "INITIALIZING SEQUENCE...",
    "CONNECTING TO HOST...",
    "ESTABLISHING LINK...",
    "ACCESS GRANTED."
];

export const Terminal: React.FC = () => {
    const [text, setText] = useState(states[0]);

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            index++;
            if (index < states.length) {
                setText(states[index]);
            } else {
                clearInterval(interval);
            }
        }, 800);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="corner-tl">
            <div className="terminal-lines">
                <div>&gt; Greetings</div>
                <div>&gt; -</div>
                <div>&gt; {text}</div>
            </div>
        </div>
    );
};
