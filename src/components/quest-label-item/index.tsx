import { FC, ReactNode } from "react";
import st from "./quest-label-item.module.css";
import { Box } from "@mui/material";

interface IProps {
  title: string;
  image?: string;
  subTitle?: string;
}

export const QuestLabelItem: FC<IProps> = ({ title, image, subTitle }) => {
  return (
    <Box className={st.wrapper}>
      <Box className="c-font-20-24 c-fw-500" component="p">
        {title}
      </Box>

      <div>
        {image && (
          <Box className={st.image} mr={0.5}>
            <img src={image} alt={subTitle ? subTitle : ""} />
          </Box>
        )}

        {subTitle && (
          <p className="c-font-12-16 c-font-color-11 c-text-center">
            {subTitle}
          </p>
        )}
      </div>
    </Box>
  );
};
