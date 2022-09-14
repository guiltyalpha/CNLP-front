import { useState, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/system";
import classnames from "classnames";
import { Icon, TimeStatus, Input, Button, Tooltip } from "@components";

import { AppContext } from "@context";

import st from "../tasks.module.css";

interface FormFields {
  answer: string
}

type Props = {
  data: any
}

export const ReferalTask = ({
  data
}: Props) => {
  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const [isError, setError] = useState<boolean>(false);
  const [copiedStatus, setCopiedStatus] = useState<boolean>(false);

  const buttonName = useMemo(() => {
    if(copiedStatus) {
      return "Copied";
    }

    return "Copy link";
  }, [copiedStatus]);

  const isDisabled = useMemo(() => {
    if(!isWalletConnected) {
      return true;
    }

    return false;
  }, [isWalletConnected]);

  const handleClick = () => {
    navigator.clipboard.writeText("test text");
    setCopiedStatus(true);
  };

  return (
    <Tooltip
      value={ !isWalletConnected ? "Login via Wallet to start task" : "" }
      placement="top"
      followCursor
    >
      <section className={ classnames(st.wrapper, st["wrapper-referal"], { [st.blocked]: !isWalletConnected }) }>
        { isError && (
          <div className={ st.error }>
            <Icon name="allarm" size="16" />

            <Box
              component="p"
              className="c-font-10-16 c-font-color"
              ml={ .5 }
            >@yourname doesn’t follow projectname on Twitter</Box>
          </div>
        ) }

        <div className={ classnames( st.left ) }>
          <div className={ classnames( st.score, st["score-referal"] ) }>
            <Icon name="loyalty-referal" size="64" />

            <p className={ classnames( st.point, "c-font-24-29 c-fw-500 c-font-color") }>5,300pnts</p>
          </div>
        </div>

        <section className={ st.content }>
          <div className={ st["social-content"] }>
            <Box mr={ 2 }>
              <p className="c-font-24-29 c-fw-500 c-font-color">Refer a friend – copy and send link to your friend</p>
            </Box>

            <Button
              className={ st.button }
              style="task"
              size="task"
              type="button"
              loading={ false }
              disabled={ isDisabled }
              onClick={ handleClick }
            >
              <div className={ classnames(st["button-content"]) }>
                <Icon
                  name={ !copiedStatus ? "link" : "check-mark" }
                  size={ !copiedStatus ? "16" : "12" }
                />

                <span className={ st["button-text"]}>{ buttonName }</span>
              </div>
            </Button>
          </div>
        </section>

        <div className={ st.timer }>
          <TimeStatus dateStart={ 1662111346000 } dateEnd={ 1662630944000 } color="var(--tasks-referal-text-color)"/>
        </div>
      </section>
    </Tooltip>
  );
};
