import { Helmet } from "react-helmet";
import { Box } from "@mui/material";
import classnames from "classnames";

import { Like } from "@components";

import { HeroSections } from "./components/hero-section";

import st from "./blog.module.css";

export const Blog = () => {
  return (
    <>
      <Helmet>
        <title>Blog</title>
      </Helmet>

      <Box
        component="section"
        className={ classnames(st.wrapper, "c-wrap") }
        mt={ 5 }
        mb={ 5 }
      >
        <Box
          component="h3"
          className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
          mb={ 3 }
        >Blog</Box>

        <HeroSections data={ [] }/>

        {/* <Like
          id="2"
          likes={ 5 }
        /> */}
      </Box>
    </>
  );
};
