import React from 'react';
import type { EventData } from './EventTimeline';

interface EventDetailProps {
    event: EventData;
    onBack: () => void;
}

export const EventDetail: React.FC<EventDetailProps> = ({ event, onBack }) => {
    return (
        <div className="animate-in fade-in slide-in-from-right-10 duration-500">
            <button
                onClick={onBack}
                className="mb-6 text-xl hover:text-[var(--accent-green)] hover:underline font-mono"
            >
                [&lt; RETURN_TO_TIMELINE]
            </button>

            <div className="border-b-2 border-[var(--text-color)] pb-4 mb-8">
                <h2 className="text-4xl md:text-5xl font-bold mb-2 uppercase">{event.title}</h2>
                <div className="flex items-center gap-4 text-[var(--accent-green)] font-mono">
                    <span>STATUS: COMPLETED</span>
                    <span>|</span>
                    <span>DATE: {event.date}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {event.images && event.images.length > 0 ? (
                    event.images.map((img, index) => (
                        <div key={index} className="border-2 border-[var(--text-color)] p-2 bg-[#111]">
                            <img
                                src={img}
                                alt={`${event.title} shot ${index + 1}`}
                                className="w-full h-64 object-cover grayscale hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                    ))
                ) : (
                    <div className="border-2 border-[var(--text-color)] p-2 bg-[#111] h-64 flex items-center justify-center">
                        <span className="text-[var(--accent-grey)]">[NO_VISUAL_RECORDS]</span>
                    </div>
                )}
            </div>

            <div className="prose prose-invert max-w-none">
                <p className="text-xl leading-relaxed font-mono whitespace-pre-wrap">
                    {event.description}
                </p>
            </div>
        </div>
    );
};
