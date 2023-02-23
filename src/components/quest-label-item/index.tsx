import { FC, useMemo } from "react";
import st from "./quest-label-item.module.css";
import { Box } from "@mui/material";

interface IProps {
  title: string;
  image?: string;
  subTitle?: string;
}

export const QuestLabelItem: FC<IProps> = ({ title, image, subTitle }) => {
  const imageUrl = useMemo(() => {
    if (image) {
      return `${process.env.REACT_APP_S3_BUCKET}/${image}`;
    }

    return null;
  }, [image]);

  return (
    <Box className={st.wrapper}>
      <Box className="c-font-20-24 c-fw-500" component="p">
        {title}
      </Box>

      <div className={st.footer}>
        {imageUrl && (
          <Box className={st.image} mr={0.5}>
            <img src={imageUrl} alt={subTitle ? subTitle : ""} />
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
