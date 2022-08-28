import image from "@assets/images/global-event/hero.png";

interface IBunnerData {
  title: string
  linkTo: string
  image: string
}

export const bunnerData: IBunnerData = {
  title: "Online meetup of KOLs among launchpads. Wednesday, September 7th.",
  linkTo: "/online-meetup",
  image: image,
};
