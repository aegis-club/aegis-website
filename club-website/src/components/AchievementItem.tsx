import React from 'react';

interface AchievementItemProps {
    title: string;
    image?: string;
    date?: string;
    description: string;
}

export const AchievementItem: React.FC<AchievementItemProps> = ({ title, image, date, description }) => {
    return (
        <article className="mb-12 border-b-2 border-dashed border-[var(--active-color)] pb-8 last:border-0 last:mb-0">
            <h3 className="text-4xl font-bold text-[var(--text-color)] mb-2 uppercase">{title}</h3>
            {date && <p className="text-[var(--accent-green)] font-mono mb-4 text-lg">&gt; TIMESTAMP: {date}</p>}

            {image ? (
                <div className="w-full max-w-2xl h-80 mb-6 border-2 border-[var(--text-color)] bg-[#111] p-1">
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    />
                </div>
            ) : (
                <div className="w-full max-w-2xl h-64 mb-6 border-2 border-[var(--text-color)] bg-[#111] flex items-center justify-center">
                    <span className="text-[var(--accent-grey)] font-mono text-xl">[NO_IMAGE_DATA_FOUND]</span>
                </div>
            )}

            <p className="text-[var(--text-color)] text-xl leading-relaxed font-mono max-w-4xl">
                {description}
            </p>
        </article>
    );
};
