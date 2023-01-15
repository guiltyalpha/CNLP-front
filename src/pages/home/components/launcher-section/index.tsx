import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Button } from "@components";

import st from "./launcher.module.css";

export const Launcher = () => {
  return (
    <Box className={classnames(st.wrapper, "c-wrap")} mb={{ xs: 6, sm: 11.75 }}>
      <div className={st.container}>
        <div className={st.content}>
          <Box
            className={classnames(
              st.title,
              "c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color",
            )}
            component="h3"
            mb={{ xs: 3, sm: 4, md: 2 }}
          >
            Guaranteed & lottery-free allocations for real users
          </Box>

          <div className={st.decor}></div>

          <p
            className={classnames(
              st.text,
              "c-font-14-20 c-sm-font-20-24 c-font-color",
            )}
          >
            We developed an easy and secure way to provide allocations to all
            our users. A sophisticated scoring system allows all investors to
            get an allocation in our presales.
          </p>

          <Button
            className={st.button}
            style="colorfull"
            href="/launcher"
            target="_self"
          >
            <div>View Presales</div>
          </Button>
        </div>
      </div>
    </Box>
  );
};
