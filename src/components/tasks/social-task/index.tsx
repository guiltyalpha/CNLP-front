import { useState, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/system";
import classnames from "classnames";
import { Icon, TimeStatus, Button, Tooltip } from "@components";

import { HelperService } from "@services";
import { AppContext } from "@context";
import { TStatus } from "@models";

import st from "../tasks.module.css";

type Props = {
  data: any
}

const icons = {
  active: "loyalty-twitter",
  done: "loyalty-done",
  expired: "loyalty-ended",
};

export const SocialTask = ({
  data
}: Props) => {
  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const [isError, setError] = useState<boolean>(false);
  const [activeStatus, setActiveStatus] = useState<number>(1);

  const status: TStatus = useMemo(() => {
    if(data.status === "expired") {
      return "expired";
    }

    if(data.status === "done") {
      return "done";
    }

    if(data.status === "done") {
      return "active";
    }

    return "active";
  }, [data]);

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
      <section className={ classnames(st.wrapper, st["wrapper-social"], { [st.blocked]: !isWalletConnected, [st.done]: status !== "active" }) }>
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
            <Icon
              name={ icons[status] }
              size="64"
            />

            { status === "active" && (
              <p className={ classnames( st.point, "c-font-20-22 c-sm-font-24-29 c-fw-500 c-font-color") }>{ HelperService.addNumberSeparator(3750) }<span className="c-font-14-16 c-fw-500 c-font-color">pnts</span></p>
            ) }

            { (status === "done" || status === "expired") && (
              <div className={ classnames( st.point) }>
                <p className="c-font-20-22 c-sm-font-24-29 c-fw-500 c-font-color">{ status === "done" ? "DONE!" : "EXPIRED" }</p>
                <p className="c-font-12-14 c-sm-font-14-16 c-fw-500 c-font-color">{ HelperService.addNumberSeparator(3750) }</p>
                <p className="c-font-12-14 c-sm-font-14-16 c-fw-500 c-font-color">pnts</p>
              </div>
            ) }
          </div>
        </div>

        <section className={ st.content }>
          <Box
            component="ul"
            className={ st.steps }
            mb={ { xs: .5, md: 0 } }
          >
            { progress.map(step => (
              <li
                className={ classnames(st.step, { [st["step-active"]]: step.status === "active" }, "c-font-10-13") }
                style={ { color: step.status === "done" ? "var(--tasks-social-text-color)" : "" } }
                key={ step.id }
              >{ step.title }</li>
            )) }
          </Box>

          <div className={ st["social-content"] }>
            <Box mr={ { md: 2 } } mb={ { xs: 1, md: 0 } }>
              <p className="c-font-24-29 c-fw-500 c-font-color">Follow Projectname on Twitter</p>
            </Box>

            { status === "active" && (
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
            ) }
          </div>
        </section>

        <div className={ st.timer }>
          <TimeStatus
            dateStart={ 1662111346000 }
            dateEnd={ 1662630944000 }
            done={ status === "done" }
            color="var(--tasks-social-text-color)"
          />
        </div>
      </section>
    </Tooltip>
  );
};
