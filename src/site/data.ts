import content from './content.json';
import art from './edu-svg.json';

export type Img = { src: string; alt: string };
export type Row = { label: string; value: string };
export type CaseStudy = {
  lede: string;
  facts: Row[];
  hero: Img;
  problem: string[];
  decisionsTitle: string;
  decisions: { title: string; rows: Row[]; image: Img }[];
  process: { image: Img; label: string }[];
  outcome: string;
  metrics: { value: string; label: string }[];
  reflection: string;
};
export type Project = {
  slug: string;
  name: string;
  title: string;
  kind: string;
  year: string;
  cover: string;
  /** Project logo, shown next to the project name when there is one. */
  logo?: string;
  summary: string;
  facts: Row[];
  images: Img[];
  next: string;
  case: CaseStudy;
};

export const projects = content.projects as Project[];
export const posters = content.posters as (Img & { title: string; year: string })[];
export const project = (slug: string) => projects.find((p) => p.slug === slug);

export const EMAIL = 'rakhaanargyawibowo@student.telkomuniversity.ac.id';
export const LINKEDIN = 'https://www.linkedin.com/in/rakha-anargya-wibowo-a38b05326';
export const INSTAGRAM = 'https://www.instagram.com/rhk4._/';
export const CV = '/cv-rakha-anargya-wibowo.pdf';

const img = (id: string, ext = 'jpg') => `/site/img/${id}.${ext}`;

export const about = {
  portrait: img('b2943cc591ece24f2abcf8d1ac40a432'),
  sticker: img('680c9194cd4c9f0cc16efecbda556acd'),
  intro:
    "Informatics student in Telkom University's International Class, with study focus of designing products. I've studied in Seoul and Jeju, and Japan is where I keep going back.",
};

export const visas = [
  { key: 'telkom', flag: art.flags[0], logo: img('be8e1eebe9a693775722dc0bff0c65ae', 'png'), name: 'Telkom University', note: 'Bandung · Home', date: '2024 – 2028' },
  { key: 'hanyang', flag: art.flags[1], logo: img('54ac17a5bb1b9868ef1458142a89b48a', 'png'), name: 'Hanyang University', note: 'Summer School', date: 'June 2026' },
  { key: 'jeju', flag: art.flags[2], logo: img('2dab6d3b825a9cd63368196103e8eeca', 'png'), name: 'Jeju National Univ.', note: 'Summer School', date: 'July 2026' },
  { key: 'kanazawa', flag: art.flags[3], logo: img('648384f6af2620390d1bb954f099152d', 'png'), name: 'Kanazawa University', note: 'Japan', date: 'Upcoming' },
];
export const passportArt = { globe: art.globe, chip: art.chip };

export const trips = [
  { src: img('680c9194cd4c9f0cc16efecbda556acd'), alt: 'Fushimi Inari, Kyoto', place: 'Fushimi Inari', jp: '伏見稲荷' },
  { src: img('dd2df04aff905138e57dc3640015dfcb'), alt: 'Snow in Japan', place: 'Snow day, Japan', jp: '雪' },
  { src: img('f872c034b7dc6874754eb5b1c96d7634'), alt: 'N Seoul Tower', place: 'N Seoul Tower', jp: 'ソウル' },
  { src: img('6336cc69ddf364b224449f7dfa4d8ac2'), alt: 'Jeju summer school', place: 'Jeju temple', jp: '済州' },
  { src: img('a0c5110db70c90769f5c3b8ffd0cb09c'), alt: 'Hanyang summer school, Seoul', place: 'Hanyang, Seoul', jp: '漢陽' },
  { src: img('cab537472224397394a4e36f20ec1012'), alt: 'City walk', place: 'City walk', jp: '散歩' },
];
