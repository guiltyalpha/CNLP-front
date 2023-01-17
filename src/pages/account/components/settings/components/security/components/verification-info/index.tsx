import { useMemo } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";

import { Icon } from "@components";
import { AppContext } from "@context";

import st from "./verification-info.module.css";

export const VerificationInfo = () => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);

  const entryType = useMemo(() =>  {
    const authType = localStorage.getItem("entryType");

    if(authType) {
      return authType;
    }

    return "";
  }, [accountInfo]);

  const entryUserName = useMemo(() =>  {
    const userName = localStorage.getItem("entryUN");

    if(userName) {
      return userName;
    }

    return "";
  }, [accountInfo]);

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
          className={ classnames(st.soc, st[`button-${ entryType }`]) }
          mr={ 2 }
        >
          { entryType && (
            <Icon
              name={ entryType }
              size="24"
            />
          ) }

          { entryUserName && (
            <Box
              className="c-font-16-22 c-fw-500 c-font-color"
              component="p"
              ml={ 1.25 }
            >{ entryUserName }</Box>
          ) }
        </Box>
      </div>
    </div>
  );
};
