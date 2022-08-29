import { Box } from "@mui/material";

import { Image } from "@components";

type Props = {
  title: string
  description: string
  image: string
}

import st from "../slider.module.css";

export const Item = ({
  title,
  description,
  image,
}: Props) => {
  return (
    <div className={ st.wrapper }>
      { image && (
        <div className={ st.img }>
          <Image src={ image } alt={ title } size="140" isBackground={ false }/>
        </div>
      ) }

      <Box
        className="c-font-20-38 c-fw-500 c-text-center c-font-color"
        component="p"
        mt={ { xs: 2, sm: 3 } }
      >
        { title }
      </Box>

      <Box
        className="c-font-16-22 c-text-center c-font-color-6"
        component="p"
        mt={ { xs: 1, md: 1.75 } }
        mb={ { xs: "auto" }}
      >
        { description }
      </Box>
    </div>
  );
};
