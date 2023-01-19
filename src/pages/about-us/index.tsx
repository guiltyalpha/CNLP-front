import { Box } from "@mui/system";
import classnames from "classnames";
import { Helmet } from "react-helmet";
import { Trans } from "@lingui/macro";

import { aboutData, aboutPointsData } from "@models";
import { Points } from "@components";

import { Slider } from "./components/slider";
import { Picker } from "./components/picker";

import st from "./about-us.module.css";

export const AboutUs = () => {
  return (
    <>
      <Helmet>
        <title>
          <Trans>About us</Trans>
        </title>
      </Helmet>

      <section className={classnames(st.wrapper, "c-wrap")}>
        <Box className={st.header} mb={{ xs: 5, sm: 7.5, md: 5 }}>
          <Box
            component="h1"
            className="c-font-32-38 c-md-font-48-56 c-fw-500 c-text-center c-font-color"
            mt={{ xs: 5, sm: 7.5 }}
            mb={2.5}
          >
            <Trans>Meet the multi-chain P4A launcher</Trans>
          </Box>

          <p className="c-font-16-22 c-sm-font-20-28 c-fw-400 c-text-center c-font-color-6">
            <Trans>
              We created absolutely new P4A model, which allows users to
              participate in sales without giveaways, lotteries or just dumb
              luck.
            </Trans>
          </p>
        </Box>

        <Box mb={7.5}>
          <Picker data={aboutData} />

          <Slider data={aboutData} />
        </Box>

        <Box mb={5}>
          <Points data={aboutPointsData} />
        </Box>
      </section>
    </>
  );
};
