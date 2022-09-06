import mishaSitalo from "@assets/images/global-event/speakers/misha-sitalo-alpha-guilty.jpg";
import lynnNguyen from "@assets/images/global-event/speakers/lynn-nguyen-roseon-world.jpeg";
import leonLee from "@assets/images/global-event/speakers/leon-lee-only1.jpeg";
import berkerZor from "@assets/images/global-event/speakers/berker-zor-babylons.jpg";
import marielaTanchez from "@assets/images/global-event/speakers/mariela-tanchez-gate-io.jpg";
import igorPlusa from "@assets/images/global-event/speakers/igor-plusa.jpg";

import roseonWorld from "@assets/images/global-event/companys-logo/roseon-world.png";
import only1 from "@assets/images/global-event/companys-logo/only1.png";
import babylons from "@assets/images/global-event/companys-logo/babylons.png";
import gateIo from "@assets/images/global-event/companys-logo/gate-io.png";
import alphaguilty from "@assets/images/global-event/companys-logo/alphaguilty.png";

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
    image: lynnNguyen,
    name: "Lynn Nguyen",
    position: "Head of Partnerships",
    project: { name: "Roseon World", link: "https://roseon.world/", logo: roseonWorld },
    socLinks: { linkedin: "https://www.linkedin.com/in/lynnnguyen268/", twitter: "https://twitter.com/lynn_roseon" },
  },
  {
    image: mishaSitalo,
    name: "Mikhail Sitalo",
    position: "CEO",
    project: { name: "Alpha Guilty", link: "https://alphaguilty.io/", logo: alphaguilty },
    socLinks: { linkedin: "https://www.linkedin.com/in/michaelsitalo/", twitter: "https://go.alphaguilty.io/twitter" },
  },
  {
    image: leonLee,
    name: "Leon Lee",
    position: "Founder and CEO",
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
    time: "1 PM - 1:10 PM GMT +2",
    title: "Welcome",
    speakers: [],
  },
  {
    time: "1:10 PM - 1:20 PM GMT +2",
    title: "How to benefit from your partners on a bear market",
    speakers: [
      { name: "Lynn Nguyen", position: "Head of Partnerships", avatar: lynnNguyen },
    ],
  },
  {
    time: "1:20 PM - 1:30 PM GMT +2",
    title: "Smart investment mechanics of tomorrow",
    speakers: [
      { name: "Mikhail Sitalo", position: "CEO", avatar: mishaSitalo },
    ],
  },
  {
    time: "1:30 PM - 1:40 PM GMT +2",
    title: "How NFTs will change the creator economy due to bear market",
    speakers: [
      { name: "Leon Lee", position: "Founder and CEO", avatar: leonLee },
    ],
  },
  {
    time: "1:40 PM - 1:50 PM GMT +2",
    title: "\"Safety guidelines\" of launchpads  could damage the ecosystem in the long run ",
    speakers: [
      { name: "Berker Zor", position: "Business Developer", avatar: berkerZor },
    ],
  },
  {
    time: "1:50 AM - 2 PM GMT +2",
    title: "How to continue in crypto during bear market without risking assets",
    speakers: [
      { name: "Mariela Tanchez", position: "Global Head of Business Development", avatar: marielaTanchez },
    ],
  },
  {
    time: "2 PM - 2:10 PM GMT +2",
    title: "How to create token economy to support your ecosystem during bear market",
    speakers: [
      { name: "Igor Płusa", position: "Entrepreneur | Advisor | Digital Assets Investor", avatar: igorPlusa },
    ],
  },
  {
    time: "2:10 PM - 2:50 PM GMT +2",
    title: "Panel Discussion",
    speakers: [],
  }
];
