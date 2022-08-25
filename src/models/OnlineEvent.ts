import speakerImage from "@assets/images/global-event/speakerItem.png";
import avatar from "@assets/images/global-event/avatar.png";

export type Agenda = {
  time: string;
  title: string;
  speakers: { name: string; position: string; avatar: string }[];
};

export const agendaData: Agenda[] = [
  {
    time: "9:30 AM - 10:50 AM GMT +2",
    title: "Statistical Mathods and Machine Learning",
    speakers: [
      { name: "Leon Lee", position: "FOUNDER & CEO OF ONLY1", avatar },
      { name: "Leon Lee", position: "FOUNDER & CEO OF ONLY1", avatar },
    ],
  },
  {
    time: "9:30 AM - 10:50 AM GMT +2",
    title: "Statistical Mathods and Machine Learning",
    speakers: [
      { name: "Leon Lee", position: "FOUNDER & CEO OF ONLY1", avatar },
      { name: "Leon Lee", position: "FOUNDER & CEO OF ONLY1", avatar },
    ],
  },
  {
    time: "9:30 AM - 10:50 AM GMT +2",
    title: "Statistical Mathods and Machine Learning",
    speakers: [
      { name: "Leon Lee", position: "FOUNDER & CEO OF ONLY1", avatar },
      { name: "Leon Lee", position: "FOUNDER & CEO OF ONLY1", avatar },
    ],
  },
  {
    time: "9:30 AM - 10:50 AM GMT +2",
    title: "Statistical Mathods and Machine Learning",
    speakers: [
      { name: "Leon Lee", position: "FOUNDER & CEO OF ONLY1", avatar },
      { name: "Leon Lee", position: "FOUNDER & CEO OF ONLY1", avatar },
    ],
  },
];

export type Speaker = {
  image: string;
  name: string;
  position: string;
  project: { name: string; link: string };
  socLinks: {
    linkedin: string;
    twitter: string;
  };
};

export const speakersData: Speaker[] = [
  {
    image: speakerImage,
    name: "Leon Lee",
    position: "FOUNDER & CEO OF ONLY1",
    project: { name: "Only 1.app", link: "#" },
    socLinks: { linkedin: "#", twitter: "#" },
  },
  {
    image: speakerImage,
    name: "Leon Lee",
    position: "FOUNDER & CEO OF ONLY1",
    project: { name: "Only 1.app", link: "#" },
    socLinks: { linkedin: "#", twitter: "#" },
  },
  {
    image: speakerImage,
    name: "Leon Lee",
    position: "FOUNDER & CEO OF ONLY1",
    project: { name: "Only 1.app", link: "#" },
    socLinks: { linkedin: "#", twitter: "#" },
  },
  {
    image: speakerImage,
    name: "Leon Lee",
    position: "FOUNDER & CEO OF ONLY1",
    project: { name: "Only 1.app", link: "#" },
    socLinks: { linkedin: "#", twitter: "#" },
  },
  {
    image: speakerImage,
    name: "Leon Lee",
    position: "FOUNDER & CEO OF ONLY1",
    project: { name: "Only 1.app", link: "#" },
    socLinks: { linkedin: "#", twitter: "#" },
  },
  {
    image: speakerImage,
    name: "Leon Lee",
    position: "FOUNDER & CEO OF ONLY1",
    project: { name: "Only 1.app", link: "#" },
    socLinks: { linkedin: "#", twitter: "#" },
  },
  {
    image: speakerImage,
    name: "Leon Lee",
    position: "FOUNDER & CEO OF ONLY1",
    project: { name: "Only 1.app", link: "#" },
    socLinks: { linkedin: "#", twitter: "#" },
  },
  {
    image: speakerImage,
    name: "Leon Lee",
    position: "FOUNDER & CEO OF ONLY1",
    project: { name: "Only 1.app", link: "#" },
    socLinks: { linkedin: "#", twitter: "#" },
  },
  {
    image: speakerImage,
    name: "Leon Lee",
    position: "FOUNDER & CEO OF ONLY1",
    project: { name: "Only 1.app", link: "#" },
    socLinks: { linkedin: "#", twitter: "#" },
  },
  {
    image: speakerImage,
    name: "Leon Lee",
    position: "FOUNDER & CEO OF ONLY1",
    project: { name: "Only 1.app", link: "#" },
    socLinks: { linkedin: "#", twitter: "#" },
  },
];
