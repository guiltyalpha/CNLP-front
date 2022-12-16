import { Box } from "@mui/system";

import { Image } from "@components";

import st from "./user.module.css";

type Props = {
  image?: string
  name?: string
  lvl: string
}

export const User = ({
  image,
  name,
  lvl,
}: Props) => {
  return (
    <section className={ st.content }>
      <Box
        className={ st.image }
        mr={ 2 }
      >
        <Image src={ image } alt={ name } size="20"/>
      </Box>

      <div className={ st.info }>
        <p className="c-font-20-24 c-fw-500 c-font-color">{ name }</p>
        <p className="c-font-16-22 c-font-color">{ lvl }</p>
      </div>
    </section>
  );
};
