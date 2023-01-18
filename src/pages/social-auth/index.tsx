import { useEffect } from "react";

export const SocialAuth = () => {
  useEffect(() => {
    window.opener.parent.postMessage(
      { target: "auth_result", location: window.location.href },
      "*",
    );

    setTimeout(() => {
      window.close();
    }, 150);
  }, []);

  return <div style={{ flex: 1 }}></div>;
};
