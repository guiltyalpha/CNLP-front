import classnames from "classnames";
import { Box } from "@mui/material";

import { Icon } from "@components";

import st from "./verification-info.module.css";

export const VerificationInfo = () => {
  return (
    <div>
      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={ .5 }
      >Verification accounts</Box>

      <Box
        className="c-font-14-20 c-font-color"
        component="p"
        mb={ 3 }
      >These account is use for login, they may differ from activity accounts</Box>

      <div className={ st.form }>
        <Box
          className={ classnames(st.soc, st["button-twitter"]) }
          mr={ 2 }
        >
          <Icon
            name="twitter"
            size="24"
          />

          <Box
            className="c-font-16-22 c-fw-500 c-font-color"
            component="p"
            ml={ 1.25 }
          >twittwrname</Box>
        </Box>
      </div>
    </div>
  );
};
