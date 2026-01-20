import React, { useEffect, useState } from 'react';
import { useMousePosition } from '../../hooks/useMousePosition';

export const StatusBoard: React.FC = () => {
    const [timeData, setTimeData] = useState({ time: "", date: "" });
    const { x, y } = useMousePosition();

    useEffect(() => {
        const update = () => {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');

            const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: '2-digit' }); // DD/MM/YY

            setTimeData({
                time: `${hours}:${minutes}:${seconds}`,
                date: dateStr
            });
        };
        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="status-block">
            <span className="status-corner-tl"></span>
            <span className="status-corner-tr"></span>
            <span className="status-corner-bl"></span>
            <span className="status-corner-br"></span>

            <div className="row">
                <span>X:{String(x).padStart(4, '0')}</span>
                <span>Y:{String(y).padStart(4, '0')}</span>
            </div>
            <div className="row">
                <span className="blink">LIVE_FEED</span>
                <span>:: ACTIVE</span>
            </div>
            <div className="row">
                <span>{timeData.time}</span>
                <span>{timeData.date}</span>
            </div>
        </div>
    );
};
