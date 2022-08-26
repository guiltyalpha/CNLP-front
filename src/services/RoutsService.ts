export const pageName = (pathName: string) => {
  const pages: any = {
    "/": "Home",
    "/dashboard": "Dashboard",
    "/terms-and-condition": "Terms and condition",
    "/privacy-policy": "Privacy policy",
    "/launcher": "Launcher",
    "/loyalty": "Loyalty",
    "/online-meetup": "Online meetup",
    "/about-us": "About us",
  };

  if(pages[pathName]) {
    return pages[pathName];
  }

  const pathArr = pathName.split("/");

  if(pathArr[1] === "project") {
    return `Project page | ${pathArr[2]}`;
  }

  if(pathArr[1] === "whitelisting") {
    return `Whitelisting page | ${pathArr[2]}`;
  }

  if(pathArr[1] === "event") {
    return `Event page | ${pathArr[2]}`;
  }

  return undefined;
};
