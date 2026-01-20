import React, { useState } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

interface ProfileCardProps {
    name: string;
    role: string;
    image?: string;
    description?: string;
    socials?: {
        github?: string;
        linkedin?: string;
        email?: string;
    };
    className?: string;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ name, role, image, description, socials, className }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    // Prevent link clicks from triggering card flip
    const handleLinkClick = (e: React.MouseEvent) => {
        e.stopPropagation();
    };

    return (
        <div
            className={`relative w-64 h-80 perspective-1000 cursor-pointer group ${className}`}
            style={{ perspective: '1000px' }}
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <div
                className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}
                style={{ transformStyle: 'preserve-3d' }}
            >

                {/* FRONT SIDE */}
                <div
                    className="absolute inset-0 backface-hidden bg-black border border-[var(--text-color)] p-4 flex flex-col items-center"
                    style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        backgroundColor: '#000000',
                        zIndex: isFlipped ? 0 : 1
                    }}
                >
                    {/* Pixel corners */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[var(--text-color)] transition-all group-hover:w-full group-hover:h-full group-hover:bg-transparent z-0"></div>
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[var(--text-color)] transition-all group-hover:w-full group-hover:h-full group-hover:bg-transparent z-0"></div>

                    <div className="relative z-10 w-full flex flex-col items-center h-full">
                        <div className="w-32 h-32 mb-4 mt-2 overflow-hidden border-2 border-[var(--text-color)] bg-neutral-900 shrink-0">
                            {image ? (
                                <img src={image} alt={name} className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-300" />
                            ) : (
                                <div className="flex items-center justify-center w-full h-full text-4xl text-[var(--accent-green)]">
                                    {name.charAt(0)}
                                </div>
                            )}
                        </div>

                        <h3 className="text-xl font-bold font-[var(--font-main)] text-[var(--text-color)] text-center">{name}</h3>
                        <p className="text-sm text-[var(--accent-green)] font-mono mt-1 mb-2 text-center">{role}</p>

                        {/* Social Icons */}
                        <div className="flex gap-4 mt-auto mb-2">
                            {socials?.github && (
                                <a href={socials.github} target="_blank" rel="noreferrer" onClick={handleLinkClick} className="text-[var(--text-color)] hover:text-[var(--accent-green)] transition-colors transform hover:scale-110">
                                    <Github size={20} />
                                </a>
                            )}
                            {socials?.linkedin && (
                                <a href={socials.linkedin} target="_blank" rel="noreferrer" onClick={handleLinkClick} className="text-[var(--text-color)] hover:text-[var(--accent-green)] transition-colors transform hover:scale-110">
                                    <Linkedin size={20} />
                                </a>
                            )}
                            {socials?.email && (
                                <a href={`mailto:${socials.email}`} onClick={handleLinkClick} className="text-[var(--text-color)] hover:text-[var(--accent-green)] transition-colors transform hover:scale-110">
                                    <Mail size={20} />
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* BACK SIDE */}
                <div
                    className="absolute inset-0 backface-hidden rotate-y-180 bg-black border border-[var(--text-color)] p-6 flex flex-col items-center justify-center text-center"
                    style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        backgroundColor: '#000000',
                        zIndex: isFlipped ? 1 : 0
                    }}
                >
                    {/* Pixel corners inverted color logic or same */}
                    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[var(--accent-green)]"></div>
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[var(--accent-green)]"></div>

                    <h3 className="text-lg font-bold text-[var(--accent-green)] mb-4">&gt; BIO_DATA</h3>
                    <p className="text-sm text-[var(--text-color)] font-mono leading-relaxed">
                        {description || "No data available in archives."}
                    </p>
                </div>
            </div>
        </div>
    );
};
