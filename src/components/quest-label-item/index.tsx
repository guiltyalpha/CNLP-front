import { FC, ReactNode } from "react";
import st from "./quest-label-item.module.css";
import { Box } from "@mui/material";

interface IProps {
  label: string;
  image?: string;
  subLabel?: string;
}

export const QuestLabelItem: FC<IProps> = ({ label, image, subLabel }) => {
  return (
    <Box className={st.wrapper}>
      <Box className="c-font-20-24 c-fw-500" component="p">
        {label}
      </Box>

      <div>
        {image && (
          <Box className={st.image} mr={0.5}>
            <img src={image} alt={subLabel ? subLabel : ""} />
          </Box>
        )}

        {subLabel && (
          <p className="c-font-12-16 c-font-color-11 c-text-center">
            {subLabel}
          </p>
        )}
      </div>
    </Box>
  );
};
