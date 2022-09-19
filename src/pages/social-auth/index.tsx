import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export const SocialAuth = () => {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const code = searchParams.get("code");
    const error = searchParams.get("error");

    if(code) {
      localStorage.setItem("twitterCode", code);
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