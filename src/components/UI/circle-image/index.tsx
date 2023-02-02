import { Box } from "@mui/material";
import { FC } from "react";
import st from "./circle-image.module.css";
import { Icon } from "@components";

interface IProps {
  src: string;
  alt: string;
  approved?: boolean;
}

export const CircleImage: FC<IProps> = ({ src, alt, approved }) => {
  return (
    <div className={st["circle-image"]}>
      {approved && (
        <Icon
          className={st["circle-image-approved"]}
          name={"quest-check-mark"}
          width={20}
          height={20}
        />
      )}
      <Box component={"img"} src={src} alt={alt} width={44} height={44} />
    </div>
  );
};
