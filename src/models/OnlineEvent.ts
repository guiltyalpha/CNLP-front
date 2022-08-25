import maciejSzafarczyk from "@assets/images/global-event/speakers/maciej-szafarczyk-hololoot.jpeg";
import allanTa from "@assets/images/global-event/speakers/allan-ta-roseon-world.jpeg";
import lynnNguyen from "@assets/images/global-event/speakers/lynn-nguyen-roseon-world.jpeg";
import leonLee from "@assets/images/global-event/speakers/leon-lee-only1.jpeg";
import berkerZor from "@assets/images/global-event/speakers/berker-zor-babylons.jpg";
import marielaTanchez from "@assets/images/global-event/speakers/mariela-tanchez-gate-io.jpg";
import igorPlusa from "@assets/images/global-event/speakers/igor-plusa.jpg";

import hololoot from "@assets/images/global-event/companys-logo/hololoot.png";
import roseonWorld from "@assets/images/global-event/companys-logo/roseon-world.png";
import only1 from "@assets/images/global-event/companys-logo/only1.png";
import babylons from "@assets/images/global-event/companys-logo/babylons.png";
import gateIo from "@assets/images/global-event/companys-logo/gate-io.png";

export type Agenda = {
  time: string;
  title: string;
  speakers: { name: string; position: string; avatar: string }[];
};

export type Speaker = {
  image: string
  name: string
  position: string
  project: {
    name: string | null
    link: string | null
    logo: string | null
  } | null
  socLinks: {
    linkedin: string
    twitter: string
  }
};

export const speakersData: Speaker[] = [
  {
    image: maciejSzafarczyk,
    name: "Maciej Szafarczyk",
    position: "COO",
    project: { name: "Hololoot", link: "https://www.hololoot.io/", logo: hololoot },
    socLinks: { linkedin: "https://www.linkedin.com/in/maciej-szafarczyk", twitter: "https://twitter.com/hololoot" },
  },
  {
    image: allanTa,
    name: "Allan Ta",
    position: "CEO",
    project: { name: "Roseon World", link: "https://roseon.world/", logo: roseonWorld },
    socLinks: { linkedin: "https://www.linkedin.com/in/allanta", twitter: "https://twitter.com/roseonallan" },
  },
  {
    image: lynnNguyen,
    name: "Lynn Nguyen",
    position: "Head of Partnerships",
    project: { name: "Roseon World", link: "https://roseon.world/", logo: roseonWorld },
    socLinks: { linkedin: "https://www.linkedin.com/in/lynnnguyen268/", twitter: "https://twitter.com/lynn_roseon" },
  },
  {
    image: leonLee,
    name: "Leon Lee",
    position: "CEO",
    project: { name: "Only1", link: "https://only1.app", logo: only1 },
    socLinks: { linkedin: "https://www.linkedin.com/in/leon-lee-ba4822108/", twitter: "https://twitter.com/leon_only1" },
  },
  {
    image: berkerZor,
    name: "Berker Zor",
    position: "Business Developer",
    project: { name: "Babylons", link: "https://babylons.io/", logo: babylons },
    socLinks: { linkedin: "https://www.linkedin.com/in/berker-zor-59588b225/", twitter: "https://twitter.com/babylonsnft" },
  },
  {
    image: marielaTanchez,
    name: "Mariela Tanchez",
    position: "Global Head of Business Development",
    project: { name: "Gate.io", link: "https://www.gate.io/ru/nft", logo: gateIo },
    socLinks: { linkedin: "https://www.linkedin.com/in/mariela-t%C3%A1nchez-3ba36554/", twitter: "https://twitter.com/mtanchezm" },
  },
  {
    image: igorPlusa,
    name: "Igor Płusa",
    position: "Entrepreneur | Advisor | Digital Assets Investor",
    project: null,
    socLinks: { linkedin: "https://www.linkedin.com/in/igor-plusa-6b5250103/", twitter: "https://mobile.twitter.com/igor_gamelounge" },
  },
];

export const agendaData: Agenda[] = [
  {
    time: "9:30 AM - 10:50 AM GMT +2",
    title: "The topic is  being clarified",
    speakers: [
      { name: "Maciej Szafarczyk", position: "COO", avatar: maciejSzafarczyk },
    ],
  },
  {
    time: "9:30 AM - 10:50 AM GMT +2",
    title: "The topic is  being clarified",
    speakers: [
      { name: "Allan Ta", position: "CEO", avatar: allanTa },
      { name: "Lynn Nguyen", position: "Head of Partnerships", avatar: lynnNguyen },
    ],
  },
  {
    time: "9:30 AM - 10:50 AM GMT +2",
    title: "The topic is  being clarified",
    speakers: [
      { name: "Leon Lee", position: "CEO", avatar: leonLee },
    ],
  },
  {
    time: "9:30 AM - 10:50 AM GMT +2",
    title: "\"Safety guidelines\" of launchpads  could damage the ecosystem in the long run ",
    speakers: [
      { name: "Berker Zor", position: "Business Developer", avatar: berkerZor },
    ],
  },
  {
    time: "9:30 AM - 10:50 AM GMT +2",
    title: "How to continue in crypto during bear market without risking assets",
    speakers: [
      { name: "Mariela Tanchez", position: "Global Head of Business Development", avatar: marielaTanchez },
    ],
  },
  {
    time: "9:30 AM - 10:50 AM GMT +2",
    title: "The topic is  being clarified",
    speakers: [
      { name: "Igor Płusa", position: "Entrepreneur | Advisor | Digital Assets Investor", avatar: igorPlusa },
    ],
  }
];
