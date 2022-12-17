import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export const SocialAuth = () => {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const code = searchParams.get("oauth_verifier") || searchParams.get("code");
    const denied = searchParams.get("denied");
    const error = searchParams.get("error");

    if(code) {
      window.close();
    }

    if(error || denied) {
      window.close();
    }
  }, []);

  return (
    <>
      <p>Done!</p>
    </>
  );
};