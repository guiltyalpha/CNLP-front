export const pageName = (pathName: string | null) => {
  if(!pathName) {
    return undefined;
  }

  const pages: any = {
    "/": "Home",
    "/dashboard": "Dashboard",
    "/terms-and-condition": "Terms and condition",
    "/privacy-policy": "Privacy policy",
    "/launcher": "Launcher",
    "/loyalty": "Loyalty",
    "/online-meetup": "Online meetup",
    "/account": "Account",
    "/login": "Login",
    "/sign-up": "Sign Up",
  };

  if(pages[pathName]) {
    return pages[pathName];
  }

  const pathArr = pathName.split("/");

  if(pathArr[1] === "project") {
    return `Project: ${ pathArr[2] }`;
  }

  if(pathArr[1] === "whitelisting") {
    return `Whitelisting: ${ pathArr[2] }`;
  }

  if(pathArr[1] === "event") {
    return `Event: ${ pathArr[2] }`;
  }

  if(pathArr[1] === "loyalty") {
    return `Loyalty: ${ pathArr[2] }`;
  }

  return undefined;
};
