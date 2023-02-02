import { useState, FC } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { ILoyaltyProject, ILoyaltyTaskPoints, IPrize } from "@models";
import { Tooltip, Button, QuestLabelItem } from "@components";
import { LoggerService } from "@services";
import { accountService } from "@api";

import { Trop } from "./components/trop";
import { PrizePool } from "./components/prize-pool";

import st from "./sticky-menu.module.css";

type Props = {
  projectData: ILoyaltyProject;
  localPoints: ILoyaltyTaskPoints;
};

export const StickyMenu: FC<Props> = ({ projectData, localPoints }: Props) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const prizePool: IPrize[] = [
    {
      place: "1",
      value: "$60 + 800SKG",
    },
    {
      place: "2",
      value: "$40 + 400SKG",
    },
    {
      place: "3",
      value: "$30 + 200SKG",
    },
    {
      place: "4-10",
      value: "$10 + 100SKG",
    },
    {
      place: "11-20",
      value: "100SKG",
    },
  ];

  const claim = async () => {
    try {
      setIsLoaded(false);

      const { data } = await accountService.putClaimReferralTokens();
    } catch (error: any) {
      LoggerService.error("Failed during claim", error);
    } finally {
      setIsLoaded(true);
    }
  };

  return (
    <>
      {projectData && (
        <div className={st.wrapper}>
          <div className={st.content}>
            <Trop place="40" localPoints={localPoints} />

            <Box
              className={classnames(
                st.goal,
                "c-font-16-22 c-fw-500 c-font-color",
              )}
              component="p"
              mt={3}
              mb={2}
            >
              <Trans>Your current prize-pool</Trans>

              <Tooltip value="" placement="top" followCursor>
                <Box
                  className={classnames(
                    st.tooltip,
                    "c-font-10-10 c-font-color-2",
                  )}
                  component="span"
                  ml={0.5}
                >
                  ?
                </Box>
              </Tooltip>
            </Box>

            <Box className={st.info} mb={3}>
              <QuestLabelItem label={"112"} subLabel={"USDT"} />
              <QuestLabelItem label={"78"} subLabel={"NFT"} />
              <QuestLabelItem label={"40"} subLabel={"AQ"} />
              <QuestLabelItem label={"WL"} />
            </Box>

            <Box mb={3}>
              <Button
                className={st.button}
                style="task"
                size="task"
                type="button"
                loading={!isLoaded}
                disabled={true}
                onClick={claim}
              >
                <Trans>Claim</Trans>
              </Button>
            </Box>

            <PrizePool data={prizePool} />
          </div>
        </div>
      )}
    </>
  );
};
