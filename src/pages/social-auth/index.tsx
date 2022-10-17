import { useEffect } from "react";
import { useSearchParams, useLocation } from "react-router-dom";

export const SocialAuth = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();

  useEffect(() => {
    const code = searchParams.get("oauth_verifier") || searchParams.get("code");
    const error = searchParams.get("error");

    if(code) {
      if(location.pathname === "/discord/callback") {
        localStorage.setItem("discordCode", code);
      }

      if(location.pathname === "/twitter/callback") {
        localStorage.setItem("twitterCode", code);
      }

      window.close();
    }

    if(error) {
      window.close();
    }
  }, []);

  return (
    <>
      <p>Done!</p>
    </>
  );
};