import { Box } from "@mui/system";
import classnames from "classnames";
import { Link } from "react-router-dom";

import { ShowMore } from "@components";

import st from "./alphaloyalty-income.module.css";

export const AlphaLoyaltyIncome = () => {
  return (
    <section className={ st.content }>
      <Box
        component="header"
        className={ st.header }
        mb={ 1.5 }
      >
        <p className="c-font-14-20 c-font-color">AlphaLoyalty Income</p>

        <Link
          to="/terms-and-condition"
          className={ classnames(st.link, "c-font-14-20") }
        >All projects</Link>
      </Box>

      <Box className={ st.cont }>
        <p className="c-font-grad c-font-32-36 c-inline-block">74.53AL</p>

        <p className="c-font-14-20 c-font-color">You did 96 Tasks in 40 Projects</p>

        <Box
          component="p"
          className="c-font-14-20 c-font-color-3"
          mt={ 2 }
          mb={ 1 }
        >
          Top 3 projects
        </Box>

        <Box
          className={ st.info }
          mb={ 1.5 }
        >
          <Box className={ st["info-item"] }>
            <p className={ classnames(st["info-item-title"], "c-font-12-16 c-font-color") }>OrbiterOne & AMLSafe spec</p>

            <div className={ st["info-decor"] } />

            <p className="c-font-12-16 c-font-color c-nowrap c-text-right">40.16AL</p>
          </Box>

          <Box className={ st["info-item"] }>
            <p className={ classnames(st["info-item-title"], "c-font-12-16 c-font-color") }>Creature Hunters</p>

            <div className={ st["info-decor"] } />

            <p className="c-font-12-16 c-font-color c-nowrap c-text-right">18.79AL</p>
          </Box>
        </Box>

        <ShowMore>
          <>
            <p>lol</p>
          </>
        </ShowMore>
      </Box>
    </section>
  );
};
