export interface Photo {
  src: string;
  alt: string;
}

export interface Album {
  /** Matches the event's slug in events.ts. */
  slug: string;
  name: string;
  photos: Photo[];
}

export const ALBUMS: Album[] = [
  {
    slug: 'sandbox-v1',
    name: 'SandBox v1.0',
    photos: [
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334592/13/part_2/img_5045.webp", alt: "Speaker at the podium in front of a full auditorium" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334595/13/part_2/img_5051.webp", alt: "Memento handover on stage" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334601/13/part_2/img_5071.webp", alt: "Participant coding on a laptop" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334607/13/part_2/img_5074.webp", alt: "Teams working at their desks" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334612/13/part_2/img_5078.webp", alt: "Lab full of teams hacking" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334618/13/part_2/img_5098%281%29.webp", alt: "Teammates talking around a desk" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334648/13/part_2/img_5101.webp", alt: "Team crowded around a laptop" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334674/13/part_2/img_5127.webp", alt: "Mentor reviewing a project with a team" },
    ],
  },
  {
    slug: 'glitchcraft-2025',
    name: 'GlitchCraft 2025',
    photos: [
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334195/13/part_1/b6f701fe-c302-48ac-a0d5-2f3b68ab3e33.webp", alt: "GlitchCraft logo on a black screen" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334231/13/part_1/img_1232.webp", alt: "Students seated in the auditorium" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334294/13/part_1/img_1242.webp", alt: "Memento handover on stage" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334325/13/part_1/img_4841.webp", alt: "Hosts at the podium during the opening" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334346/13/part_1/img_4853.webp", alt: "Classical dance performance on stage" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334455/13/part_1/img_4874.webp", alt: "Guests seated on stage during the opening" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334502/13/part_1/img_4894.webp", alt: "Guests and faculty lighting the lamp" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334517/13/part_1/img_4940.webp", alt: "Team solving a puzzle around a table" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334524/13/part_1/img_4975.webp", alt: "Two players in a mobile gaming match" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334530/13/part_1/img_4988.webp", alt: "Winner receiving a certificate" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334541/13/part_1/img_4992.webp", alt: "Participant receiving a certificate" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334556/13/part_1/img_4994.webp", alt: "Winning team with their certificates" },
    ],
  },
  {
    slug: 'internal-ctf',
    name: 'Internal CTF',
    photos: [
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769350363/internal/part_1/0be4b591-692c-4464-b19f-3b2a241cded6.webp", alt: "Player receiving a certificate" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769350426/internal/part_1/118b6fab-d76e-4a7c-ac32-7a062ade8315.webp", alt: "Organisers under the AEGIS Internal CTF screen" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769350429/internal/part_1/2fea7d9b-c01f-4e38-9796-33fa86adcbb9.webp", alt: "Player receiving a certificate from faculty" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769350431/internal/part_1/7687d504-2a05-4545-ad4b-6445536680f7.webp", alt: "Lab full of players" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769350433/internal/part_1/85cf7454-55e7-44ba-9b92-bbb6e57dde33.webp", alt: "Team huddled over one machine" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769350435/internal/part_1/9970ed98-7daf-45b2-a511-e71f7059d53c.webp", alt: "Winner receiving a certificate" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769350438/internal/part_1/9cf5635b-36fd-4580-b70d-923e5e2f0059.webp", alt: "Faculty watching the final round" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769350440/internal/part_1/aec6c96a-8a61-4ca9-a118-2793709f5d4a.webp", alt: "Closing ceremony in the lab" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769350443/internal/part_1/b099af83-ed4b-4851-a498-3e1859ee5e32.webp", alt: "Players mid-challenge in the lab" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769350446/internal/part_1/c8dbbd5f-b09a-4002-910b-e70ed3755b95.webp", alt: "Player receiving a certificate from faculty" },
    ],
  },
  {
    slug: 'decipher',
    name: 'Decipher',
    photos: [
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769351388/decipher/part_1/449861862_1423503301697475_962577956326255330_n.webp", alt: "Decipher organising team" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769351390/decipher/part_1/450350799_291026380762216_7144603823522665318_n.webp", alt: "Lighting the lamp at the opening" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769351391/decipher/part_1/450354004_997840622038225_1691714042900748798_n.webp", alt: "Players working out a clue on paper" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769351393/decipher/part_1/450354015_900440028790383_3667514531210248596_n.webp", alt: "Lab full of players" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769351395/decipher/part_1/450480859_376491748417569_5738038878740339533_n.webp", alt: "Decipher participants together" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769351396/decipher/part_1/450483164_1703233770420030_5538688039029738938_n.webp", alt: "Players mid-challenge" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769351399/decipher/part_1/450495945_2541304839413105_1824056543811141572_n.webp", alt: "Everyone who played Decipher" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769351400/decipher/part_1/450498320_1616932015755097_6386575195115765050_n.webp", alt: "Faculty at the opening ceremony" },
      { src: "https://res.cloudinary.com/dyiohvauq/image/upload/v1769351402/decipher/part_1/450507270_502833992314711_8852561992663941288_n.webp", alt: "Player at a terminal" },
    ],
  },
];
