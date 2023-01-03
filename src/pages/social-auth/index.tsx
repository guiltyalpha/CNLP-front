export const SocialAuth = () => {
  window.opener.parent.postMessage({ target: "auth_result", location: window.location.href }, "*");
  window.close();

  return (
    <></>
  );
};