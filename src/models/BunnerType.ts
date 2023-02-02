import image from "@assets/images/bunner/bear2.png";

interface IBunnerData {
  title: string;
  linkTo: string;
  image: string;
}

export const bunnerData: IBunnerData = {
  title:
    "AlphaGuilty twitter space with KOL's about 2023 trends. Friday, January 6th.",
  linkTo: "/events/twitterspace2",
  image: image,
};

export const bunnerDayEnd = "2023-01-07";
