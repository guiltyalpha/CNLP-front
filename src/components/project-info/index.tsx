import { FC } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";

import { Image, Icon } from "@components";

import st from "./project-info.module.css";

interface ProjectInfoProps {
  image?: string | null;
  imageSize?: string;
  iconSize?: string;
  approved: boolean;
  title: string;
  subTitle?: string;
  type?: "primary" | "secondary";
}

export const ProjectInfo: FC<ProjectInfoProps> = ({
  image = null,
  imageSize = "36",
  iconSize = "12",
  approved,
  title,
  subTitle = undefined,
  type = "primary",
}) => {
  return (
    <div className={st.wrapper}>
      <div
        className={st["image-wrapper"]}
        style={{
          width: `${imageSize}px`,
          minWidth: `${imageSize}px`,
          height: `${imageSize}px`,
        }}
      >
        <div
          className={st.image}
          style={{
            width: `${imageSize}px`,
            minWidth: `${imageSize}px`,
            height: `${imageSize}px`,
          }}
        >
          <Image src={image ? image : ""} size="16" />
        </div>

        {approved && iconSize && (
          <Icon
            className={classnames(st.icon, st[type])}
            name={"quest-check-mark"}
            size={iconSize}
            style={{ position: "absolute", bottom: 0, right: 0 }}
          />
        )}
      </div>

      <div className={st.content}>
        <p className={classnames(st.title, [st[type]])}>{title}</p>

        {subTitle && (
          <p className={classnames(st["sub-title"], [st[type]])}>{subTitle}</p>
        )}
      </div>
    </div>
  );
};
