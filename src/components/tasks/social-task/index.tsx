import { useState, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/system";
import classnames from "classnames";
import { Icon, TimeStatus, Input, Button, Tooltip } from "@components";

import { AppContext } from "@context";

import st from "../tasks.module.css";

type Props = {
  data: any
}

export const SocialTask = ({
  data
}: Props) => {
  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const [isError, setError] = useState<boolean>(false);
  const [activeStatus, setActiveStatus] = useState<number>(1);

  const progress = useMemo(() => {
    const steps = [
      {
        id: 1,
        name: "Connect",
        title: "Connect -",
        status: activeStatus === 1 ? "active" : activeStatus > 1 ? "done" : "",
      },
      {
        id: 2,
        name: "Follow",
        title: "Follow -",
        status: activeStatus === 2 ? "active" : activeStatus > 2 ? "done" : "",
      },
      {
        id: 3,
        name: "Confirm",
        title: "Confirm",
        status: activeStatus === 3 ? "active" : activeStatus > 3 ? "done" : "",
      },
    ];

    return steps;
  }, [activeStatus]);

  const buttonName = useMemo(() => {
    return progress[activeStatus - 1]?.name || "Done";
  }, [activeStatus]);

  const isDisabled = useMemo(() => {
    if(!isWalletConnected) {
      return true;
    }

    return false;
  }, [isWalletConnected]);

  return (
    <Tooltip
      value={ !isWalletConnected ? "Login via Wallet to start task" : "" }
      placement="top"
      followCursor
    >
      <section className={ classnames(st.wrapper, st["wrapper-social"], { [st.blocked]: !isWalletConnected }) }>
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
          <div className={ classnames( st.score, st["score-social"] ) }>
            <Icon name="loyalty-twitter" size="64" />

            <p className={ classnames( st.point, "c-font-24-29 c-fw-500 c-font-color") }>3,750pnts</p>
          </div>
        </div>

        <section className={ st.content }>
          <ul className={ st.steps }>
            { progress.map(step => (
              <li
                className={ classnames(st.step, { [st["step-active"]]: step.status === "active" }, "c-font-10-13") }
                style={ { color: step.status === "done" ? "var(--tasks-social-text-color)" : "" } }
                key={ step.id }
              >{ step.title }</li>
            )) }
          </ul>

          <div className={ st["social-content"] }>
            <Box mr={ 2 }>
              <p className="c-font-24-29 c-fw-500 c-font-color">Follow Projectname on Twitter</p>
            </Box>

            <Button
              className={ st.button }
              style="task"
              size="task"
              type="button"
              loading={ false }
              disabled={ isDisabled }
            >
              <div className={ classnames(st["button-content"], { [st["twitter"]]: true }) }>
                <Icon
                  name="twitter"
                  size="16"
                />

                <span className={ st["button-text"]}>{ buttonName }</span>
              </div>
            </Button>
          </div>
        </section>

        <div className={ st.timer }>
          <TimeStatus dateStart={ 1662111346000 } dateEnd={ 1662630944000 } color="var(--tasks-social-text-color)"/>
        </div>
      </section>
    </Tooltip>
  );
};
