export interface Achievement {
  title: string;
  rank: string;
  when: string;
  about: string;
  people: string[];
  image: string;
  imageAlt: string;
}

const uploads = 'https://res.cloudinary.com/dyiohvauq/image/upload';

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Smart India Hackathon 2025',
    rank: 'Winner',
    when: '2025',
    about: 'Won the Smart India Hackathon 2025 as part of team DedSec.',
    people: ['R Aswin', 'Ritisha Bhattacharjee', 'Shreyas Reddy B', 'H Sanjay'],
    image: `${uploads}/v1770023326/uploads/kmavqiu1ltbbu1yzzzxz.jpg`,
    imageAlt: 'The Smart India Hackathon winning team',
  },
  {
    title: 'HackSky: Pan India Hackathon',
    rank: '3rd place',
    when: '2025',
    about: 'Won 3rd place at the 48-hour hackathon by Kaspersky at MIT Bengaluru.',
    people: ['Karan Jain', 'Samarth B C', 'Saqlain Ahmed'],
    image: `${uploads}/v1770023403/uploads/jeb1imjdykardwtwikeu.jpg`,
    imageAlt: 'The HackSky team with their award',
  },
  {
    title: 'Code of Honour 2.0',
    rank: '1st place',
    when: '12 October 2025',
    about:
      'Won the 30-hour hackathon at PES University. The team cleared a competitive CTF round into the top 37, then reached the top 10 to present the final solution.',
    people: ['Devansh Pateriya', 'Keshav Lath', 'Shubham Verma', 'Tanmay Srivastava'],
    image: `${uploads}/v1769366839/aegis/events/achieveent.jpg`,
    imageAlt: 'The Code of Honour 2.0 team at work',
  },
  {
    title: 'Udaya 1.0 Hackathon',
    rank: '1st place',
    when: '27 September 2025',
    about:
      'Won the AI-first campus digitization track, organised by the Computer Science and Design department of DSCE.',
    people: ['Devansh Pateriya', 'Keshav Lath', 'Shubham Verma', 'Tanmay Srivastava'],
    image: `${uploads}/v1770023483/uploads/d5k2swdbkvgsgpm2o7lx.jpg`,
    imageAlt: 'The Udaya 1.0 team on stage with their prize cheque',
  },
  {
    title: 'Annual Sports Meet',
    rank: '3rd place',
    when: '2025',
    about: 'Took 3rd place in the 100-metre race at the DSCE Annual Sports Day.',
    people: ['Dhanya A R'],
    image: `${uploads}/v1769367075/aegis/events/achievement.jpg`,
    imageAlt: 'Dhanya A R receiving a certificate',
  },
  {
    title: 'National and state fencing',
    rank: 'Silver and bronze',
    when: '2024–2025',
    about:
      "Won silver and bronze in senior women's individual foil. Ranked in the top 10 for VTU at the All India Inter University Championship in Amritsar, and in the top 16 for Karnataka at the 31st Junior Nationals.",
    people: ['Letitia Gilbert'],
    image: `${uploads}/v1769367165/aegis/events/achiev.jpg`,
    imageAlt: 'Letitia Gilbert at the fencing championships',
  },
  {
    title: 'IEEE Hyderabad Cybersecurity Hackathon',
    rank: 'Winner',
    when: '2024',
    about: 'Won the AIRS (Automated Incidence Response System) track.',
    people: ['Samarth BC', 'Nikita K', 'Dhruti GP', 'Nikhita T'],
    image: `${uploads}/v1770023577/uploads/rzybdg95hv7ildtqqwhg.jpg`,
    imageAlt: 'The team presenting their system in the online final',
  },
];
