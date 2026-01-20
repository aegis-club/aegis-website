import React from 'react';

export interface EventData {
    id: string;
    title: string;
    date: string;
    description: string;
    images?: string[];
}

interface EventTimelineProps {
    events: EventData[];
    onSelectEvent: (event: EventData) => void;
}

export const EventTimeline: React.FC<EventTimelineProps> = ({ events, onSelectEvent }) => {
    return (
        <div className="relative border-l-2 border-dashed border-[var(--text-color)] ml-4 my-8 pl-8">
            {events.map((event) => (
                <div
                    key={event.id}
                    className="mb-12 relative group cursor-pointer"
                    onClick={() => onSelectEvent(event)}
                >
                    {/* Node/Marker */}
                    <div className="absolute -left-[41px] top-1 w-6 h-6 bg-black border-2 border-[var(--text-color)] group-hover:bg-[var(--accent-green)] transition-colors duration-300"></div>

                    {/* Date */}
                    <div className="text-[var(--accent-green)] font-mono text-sm mb-1 group-hover:translate-x-2 transition-transform duration-300">
                        {event.date}
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-[var(--text-color)] group-hover:text-[var(--accent-green)] transition-colors duration-300">
                        {event.title}
                    </h3>

                    {/* Small Preview Line */}
                    <p className="text-[var(--accent-grey)] text-sm mt-1 max-w-md truncate">
                        {event.description}
                    </p>
                </div>
            ))}

            {/* End Terminator */}
            <div className="absolute -left-[9px] bottom-0 w-4 h-4 bg-[var(--text-color)]"></div>
        </div>
    );
};
