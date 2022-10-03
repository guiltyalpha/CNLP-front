import { useEffect, useState } from "react";
import { Icon } from "@components";
import { Box } from "@mui/material";
import classnames from "classnames";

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

  const handleClick = () => {
    const likedIds = localStorage.getItem("likedIds");

    if(!likedIds) {
      localStorage.setItem("likedIds", `,${id},`);
      setIsLiked(true);

      return;
    }

    const isLiked = likedIds.includes(`,${id},`);

    if(isLiked) {
      const updatesString = likedIds.replace(`,${id},`, "");
      localStorage.setItem("likedIds", updatesString);
      setIsLiked(false);

      return;
    }

    const updatesString = `${likedIds},${id},`;
    localStorage.setItem("likedIds", updatesString);
    setIsLiked(true);
  };

  useEffect(() => {
    const likedIds = localStorage.getItem("likedIds");

    if(!likedIds) {
      setIsLiked(false);

      return;
    }

    const isLiked = likedIds.includes(`,${id},`);

    if(isLiked) {
      setIsLiked(true);

      return;
    }

    setIsLiked(false);
  }, []);

  return (
    <div className={ classnames(st.wrapper, "c-font-color") }>
      <Icon
        className={ classnames({ [st.active]: isLiked }, st.icon) }
        name="like"
        height="16"
        width="16"
        onClick={ handleClick }
      />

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
