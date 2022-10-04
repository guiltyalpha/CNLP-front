import { useEffect, useState } from "react";
import { Icon } from "@components";
import { Box } from "@mui/material";
import classnames from "classnames";
import { CircularProgress } from "@mui/material";

import st from "./like.module.css";

type Props = {
  id: string
  likes: number
}

export const Like = ({
  id,
  likes
}: Props) => {
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const handleClick = () => {
    setIsLoaded(false);
    const likedIds = localStorage.getItem("likedIds");

    if(!likedIds) {
      localStorage.setItem("likedIds", `,${id},`);
      setIsLiked(true);
      setIsLoaded(true);

      return;
    }

    const isLiked = likedIds.includes(`,${id},`);

    if(isLiked) {
      const updatesString = likedIds.replace(`,${id},`, "");
      localStorage.setItem("likedIds", updatesString);
      setIsLiked(false);
      setIsLoaded(true);

      return;
    }

    const updatesString = `${likedIds},${id},`;
    localStorage.setItem("likedIds", updatesString);
    setIsLiked(true);
    setIsLoaded(true);
  };

  useEffect(() => {
    const likedIds = localStorage.getItem("likedIds");

    if(!likedIds) {
      setIsLiked(false);
      setIsLoaded(true);

      return;
    }

    const isLiked = likedIds.includes(`,${id},`);

    if(isLiked) {
      setIsLiked(true);
      setIsLoaded(true);

      return;
    }

    setIsLiked(false);
    setIsLoaded(true);
  }, []);

  return (
    <div className={ classnames(st.wrapper, "c-font-color") }>
      { !isLoaded && (
        <CircularProgress color="inherit" size={ 16 } />
      ) }

      { isLoaded && (
        <Icon
          className={ classnames({ [st.active]: isLiked }, st.icon) }
          name="like"
          height="16"
          width="16"
          onClick={ handleClick }
        />
      ) }

      <Box
        component="p"
        ml={ .5 }
        className="c-font-14-20"
      >
        { likes }
      </Box>
    </div>
  );
};
