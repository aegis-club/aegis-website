import { Link } from 'react-router-dom';

const PageLayout: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
    return (
        <div className="content-stage">
            <h2 style={{ fontSize: '5rem', marginBottom: '2rem', borderBottom: '2px solid var(--text-color)', display: 'inline-block' }}>{title}</h2>
            <div style={{ fontSize: '1.7rem', lineHeight: '1.8' }}>
                {children}
            </div>
        </div>
    );
};

export const About: React.FC = () => (
    <PageLayout title="ABOUT US">
        <p>Aegis is where curiosity meets action. We believe real learning doesn’t happen in isolation or through theory alone. Instead, it happens by building, breaking, and competing. Through hackathons, CTFs, and hands-on challenges, we push ourselves to think deeper, move faster, and perform under pressure.</p>
        <br />
        <p>At Aegis, problems are meant to be solved, not observed. We collaborate, experiment, fail, iterate, and return stronger, turning curiosity into capability and capability into results.</p>
        <br />
        <p>What defines Aegis is execution. We show up, we compete, and we deliver.</p>
    </PageLayout>
);

export const Members: React.FC = () => (
    <PageLayout title="MEMBERS">
        <p>Select Personnel Category:</p>
        <ul style={{ listStyle: 'none', padding: 0, marginTop: '2rem' }}>
            <li style={{ marginBottom: '1rem' }}><Link to="/members/faculty" className="hover:text-[var(--accent-green)] hover:underline">&gt; FACULTY</Link></li>
            <li style={{ marginBottom: '1rem' }}><Link to="/members/2nd-year" className="hover:text-[var(--accent-green)] hover:underline">&gt; 2ND YEAR</Link></li>
            <li style={{ marginBottom: '1rem' }}><Link to="/members/3rd-year" className="hover:text-[var(--accent-green)] hover:underline">&gt; 3RD YEAR</Link></li>
            <li style={{ marginBottom: '1rem' }}><Link to="/members/4th-year" className="hover:text-[var(--accent-green)] hover:underline">&gt; 4TH YEAR</Link></li>
        </ul>
    </PageLayout>
);

import { AchievementItem } from '../components/AchievementItem';

export const Achievements: React.FC = () => (
    <PageLayout title="ACHIEVEMENTS">
        <AchievementItem
            title="Sih Winners 2024"
            date="2024-12-12"
            description="Our elite team infiltrated the national finals and secured the first position in the Smart India Hackathon. The solution involved a decentralized communication grid for disaster management."
        />
        <AchievementItem
            title="Global CTF Finalists"
            date="2025-01-15"
            description="Ranked in the top 10% globally in the 'Capture the Flag' cybersecurity challenge. Cracked over 50 binaries and reversed engineered custom malware samples."
        />
        <AchievementItem
            title="Open Source Contribution Award"
            date="2025-06-20"
            description="Recognized for major contributions to the Linux kernel and several high-profile security tools. We believe in open knowledge and secure code."
        />
    </PageLayout>
);

import { useState } from 'react';
import { EventTimeline, type EventData } from '../components/EventTimeline';
import { EventDetail } from '../components/EventDetail';

const SAMPLE_EVENTS: EventData[] = [
    {
        id: '1',
        title: 'Intro to Reverse Engineering',
        date: '2026-02-15',
        description: 'A deep dive into assembly code, binary analysis, and cracking legacy software. Tools required: Ghidra, IDA Pro.',
        images: []
    },
    {
        id: '2',
        title: 'LAN Party & Pizza',
        date: '2026-03-01',
        description: 'Casual networking event. CS 1.6 tournament and retro gaming showcase. Pizza provided by Faculty.',
        images: []
    },
    {
        id: '3',
        title: 'Cyber Defense Workshop',
        date: '2026-03-20',
        description: 'Hands-on session on hardening Linux servers and securing web applications against OWASP Top 10 vulnerabilities.',
        images: []
    },
    {
        id: '4',
        title: 'Annual Hackathon',
        date: '2026-04-10',
        description: '24-hour coding marathon. Theme: "Retro Future". Build tools that merge old-school aesthetics with modern tech.',
        images: [
            '/api/placeholder/400/320',
            '/api/placeholder/400/320'
        ]
    },
    {
        id: '5',
        title: 'Hardware Hacking Expo',
        date: '2026-05-05',
        description: 'Learn to solder, dump roms, and glitch hardware. Bring your old GameBoys and routers.',
        images: []
    },
    {
        id: '6',
        title: 'AI Security Summit',
        date: '2026-06-12',
        description: 'Exploring adversarial attacks on LLMs and how to defend against prompt injection.',
        images: []
    },
    {
        id: '7',
        title: 'Cryptography Challenge',
        date: '2026-07-20',
        description: 'A week-long puzzle hunt involving classical ciphers, steganography, and modern encryption breaking.',
        images: []
    },
    {
        id: '8',
        title: 'Social Engineering Workshop',
        date: '2026-08-15',
        description: 'Understanding the human element of security. Role-playing scenarios and phishing analysis.',
        images: []
    }
];

export const Events: React.FC = () => {
    const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);

    return (
        <PageLayout title="EVENTS">
            {selectedEvent ? (
                <EventDetail event={selectedEvent} onBack={() => setSelectedEvent(null)} />
            ) : (
                <>
                    <p className="mb-6">Timeline of Operations:</p>
                    <EventTimeline events={SAMPLE_EVENTS} onSelectEvent={setSelectedEvent} />
                </>
            )}
        </PageLayout>
    );
};

import { Gallery as GalleryComponent } from '../components/Gallery';

const SAMPLE_GALLERY_IMAGES = [
    { id: '1', src: '/api/placeholder/400/300', alt: 'Hackathon 2025 - Team Photo', span: 'medium' as const },
    { id: '2', src: '/api/placeholder/300/400', alt: 'CTF Competition Finals', span: 'large' as const },
    { id: '3', src: '/api/placeholder/400/300', alt: 'Server Room Setup', span: 'small' as const },
    { id: '4', src: '/api/placeholder/300/400', alt: 'Workshop Session', span: 'large' as const },
    { id: '5', src: '/api/placeholder/400/300', alt: 'Lab Equipment', span: 'medium' as const },
    { id: '6', src: '/api/placeholder/400/300', alt: 'Networking Event', span: 'small' as const },
    { id: '7', src: '/api/placeholder/300/400', alt: 'Code Review Session', span: 'large' as const },
    { id: '8', src: '/api/placeholder/400/300', alt: 'Project Showcase', span: 'medium' as const },
    { id: '9', src: '/api/placeholder/400/300', alt: 'Hardware Hacking', span: 'small' as const },
    { id: '10', src: '/api/placeholder/300/400', alt: 'Security Conference', span: 'large' as const },
    { id: '11', src: '/api/placeholder/400/300', alt: 'Team Meeting', span: 'small' as const },
    { id: '12', src: '/api/placeholder/400/300', alt: 'Retro Gaming Night', span: 'medium' as const },
];

export const GalleryPage: React.FC = () => (
    <PageLayout title="GALLERY">
        <p className="mb-6">Visual Archives - Click to Enlarge:</p>
        <GalleryComponent images={SAMPLE_GALLERY_IMAGES} />
    </PageLayout>
);
