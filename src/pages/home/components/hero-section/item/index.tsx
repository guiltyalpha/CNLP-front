import { Box } from "@mui/material";
import classNames from "classnames";
import { useNavigate } from"react-router-dom";

import { Button, Image } from "@components";
import { IHomeHeroSectionData } from "@models";

type Props = {
  data: IHomeHeroSectionData
}

import st from "./item.module.css";

export const Item = ({
  data,
}: Props) => {
  const navigate = useNavigate();

  return (
    <div
      className={ st.wrapper }
      onClick={ () => {
        navigate(`project/${ data.linkTitle }`);
      } }
    >
      <div className={ st.content }>
        <div className={ st.text }>
          <p className={ classNames(st.type, "c-font-12-16 c-md-font-14-19 c-fw-500 c-letter-spacing-2 c-uppercase") }>Featured Project</p>

          <Box
            className="c-font-32-38 c-md-font-48-56 c-fw-500 c-font-color"
            component="p"
            mt={ { xs: 1, md: 1.75 } }
          >
            { data.projectName }
          </Box>

          <Box
            className="c-font-16-22 c-md-font-20-24 c-font-color"
            component="p"
            mt={ { xs: 1, md: 1.75 } }
            mb={ { xs: "auto" }}
          >
            { data.description }
          </Box>

          <Box
            className={ st.button }
            mt={ { xs: 2, sm: 3, md: 4.75 } }
          >
            <Button
              style="primary"
            >Go to the Project</Button>
          </Box>
        </div>

        { data.image && (
          <div className={ st.img }>
            <Image src={ data.image } alt={ data.projectName } size="140" />
          </div>
        ) }
      </div>

      <div className={ st.decor }>
        { data.image && (
          <img
            className="lazyload"
            src={ data.image }
            alt={ data.projectName }
          />
        ) }
      </div>
    </div>
  );
};
