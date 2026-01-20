import React from 'react';
import { Link } from 'react-router-dom';
import { ProfileCard } from '../../components/ProfileCard';

// Shared layout for subpages to keep consistency
const MemberSubPageLayout: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="content-stage w-full">
        <div className="flex items-center justify-between mb-8 border-b-2 border-[var(--text-color)] pb-4">
            <h2 style={{ fontSize: '3rem' }}>{title}</h2>
            <Link to="/members" className="text-xl hover:text-[var(--accent-green)] hover:underline">[&lt; BACK]</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {children}
        </div>
    </div>
);

export const Faculty: React.FC = () => (
    <MemberSubPageLayout title="FACULTY">
        <ProfileCard name="Dr. A. Smith" role="Faculty Advisor" description="Expert in Cryptography and Network Security. 15+ years of academic excellence." socials={{ email: "asmith@university.edu", linkedin: "https://linkedin.com" }} />
        <ProfileCard name="Prof. B. Jones" role="Mentor" description="Specializes in AI/ML and Data Science. Guiding students to build the future." socials={{ github: "https://github.com", email: "bjones@university.edu" }} />
        <ProfileCard name="Dr. C. Williams" role="Research Head" description="Focus on Quantum Computing and post-quantum cryptography algorithms." socials={{ linkedin: "https://linkedin.com", email: "cwilliams@university.edu" }} />
        <ProfileCard name="Prof. D. Brown" role="Lab Coordinator" description="Managing state-of-the-art cyber ranges and hardware security labs." socials={{ email: "dbrown@university.edu" }} />
        <ProfileCard name="Dr. E. Davis" role="Ethics Advisor" description="Ensuring responsible disclosure and ethical hacking practices." socials={{ linkedin: "https://linkedin.com" }} />
        <ProfileCard name="Prof. F. Miller" role="Industry Liaison" description="Bridging the gap between academia and corporate security needs." socials={{ linkedin: "https://linkedin.com", email: "fmiller@university.edu" }} />
    </MemberSubPageLayout>
);

export const SecondYear: React.FC = () => (
    <MemberSubPageLayout title="2ND YEAR">
        <ProfileCard name="Cadet X" role="Developer" description="Full stack developer with a passion for retro tech." socials={{ github: "https://github.com", linkedin: "https://linkedin.com", email: "x@aegis.club" }} />
        <ProfileCard name="Cadet Y" role="Designer" description="Pixel artist and UI/UX enthusiast." socials={{ github: "https://github.com", linkedin: "https://linkedin.com", email: "y@aegis.club" }} />
        <ProfileCard name="Cadet Z" role="Hacker" description="CTF player and penetration tester." socials={{ github: "https://github.com", linkedin: "https://linkedin.com", email: "z@aegis.club" }} />
        <ProfileCard name="Cadet A" role="Script Kiddie" description="Learning the ropes. Passionate about automation." socials={{ github: "https://github.com" }} />
        <ProfileCard name="Cadet B" role="Network Engineer" description="Configuring routers and firewalls is my hobby." socials={{ linkedin: "https://linkedin.com" }} />
        <ProfileCard name="Cadet C" role="Forensics" description="Digging into digital footprints and file structures." socials={{ email: "c@aegis.club" }} />
    </MemberSubPageLayout>
);

export const ThirdYear: React.FC = () => (
    <MemberSubPageLayout title="3RD YEAR">
        <ProfileCard name="Officer Alpha" role="Tech Lead" description="Orchestrating system architecture and code reviews." socials={{ github: "https://github.com", linkedin: "https://linkedin.com", email: "alpha@aegis.club" }} />
        <ProfileCard name="Officer Beta" role="Event Lead" description="Managing logistics and operations for club events." socials={{ github: "https://github.com", linkedin: "https://linkedin.com", email: "beta@aegis.club" }} />
        <ProfileCard name="Officer Gamma" role="Content Lead" description="Creating workshops and tutorials for new members." socials={{ linkedin: "https://linkedin.com" }} />
        <ProfileCard name="Officer Delta" role="CTF Captain" description="Leading the team to victory in global competitions." socials={{ github: "https://github.com" }} />
        <ProfileCard name="Officer Epsilon" role="DevOps" description="Maintaining CI/CD pipelines and server infrastructure." socials={{ github: "https://github.com", email: "ops@aegis.club" }} />
        <ProfileCard name="Officer Zeta" role="Treasurer" description="Managing club funds and sponsorship deals." socials={{ linkedin: "https://linkedin.com", email: "money@aegis.club" }} />
    </MemberSubPageLayout>
);

export const FourthYear: React.FC = () => (
    <MemberSubPageLayout title="4TH YEAR">
        <ProfileCard name="Commander One" role="President" description="Leading the Aegis initiative. Visionary and strategist." socials={{ github: "https://github.com", linkedin: "https://linkedin.com", email: "prez@aegis.club" }} />
        <ProfileCard name="Commander Two" role="Vice President" description="Ensuring operational efficiency and member growth." socials={{ github: "https://github.com", linkedin: "https://linkedin.com", email: "vp@aegis.club" }} />
        <ProfileCard name="Commander Three" role="General Secretary" description="Coordinating between all departments and the university." socials={{ linkedin: "https://linkedin.com" }} />
        <ProfileCard name="Commander Four" role="Technical Head" description="Overseeing all technical projects and innovation." socials={{ github: "https://github.com" }} />
        <ProfileCard name="Commander Five" role="Outreach Head" description="Building relationships with other clubs and organizations." socials={{ linkedin: "https://linkedin.com", email: "pr@aegis.club" }} />
        <ProfileCard name="Commander Six" role="Alumni Relations" description="Connecting past members with current students." socials={{ linkedin: "https://linkedin.com" }} />
    </MemberSubPageLayout>
);
