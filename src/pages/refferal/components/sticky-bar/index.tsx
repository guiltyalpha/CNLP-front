import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";
import classnames from "classnames";
import { Link } from "react-router-dom";

import { Icon } from "@components";

import st from "./sticky-bar.module.css";

export const StickyBar = () => {
  return (
    <div className={st.wrapper}>
      <div className={st.content}>
        <Box
          component="p"
          className={classnames(
            st.title,
            "c-font-20-24 c-sm-font-32-36 c-font-grad",
          )}
          mb={{ xs: 2.5, sm: 3 }}
        >
          <Trans>INVITE FRIENDS & EARN TOKENS</Trans>
        </Box>

        <Box component="p" className="c-font-14-20 c-font-color">
          <Trans>
            Get up to 25% of your friends profits by building your referral
            empire
          </Trans>
        </Box>

        <Link
          to="/sign-up"
          className={classnames(st.link, "c-font-14-20 c-font-color-3")}
        >
          <Box component="span" mr={0.5}>
            <Trans>Learn How</Trans>
          </Box>

          <Icon
            style={{ transform: "rotate(90deg)" }}
            size="14"
            name="arrow-straight"
          />
        </Link>
      </div>

      <div className={st.image}>
        <div className={st.decor} />
      </div>
    </div>
  );
};
