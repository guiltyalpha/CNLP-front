import { useState, FC } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { ILoyaltyProject, RewardToken } from "@models";
import { Tooltip, Button, QuestLabelItem, ShowMore } from "@components";
import { LoggerService } from "@services";
import { accountService } from "@api";

import { Trop } from "./components/trop";
import { PrizePool } from "./components/prize-pool";
import { ClaimPopup } from "./components/claim-popup";

import st from "./sticky-menu.module.css";

type StickyMenuProps = {
  className?: string;
  projectData: ILoyaltyProject;
  localPoints: number;
  isShowDetails: boolean;
  place: number | null;
};

export const StickyMenu: FC<StickyMenuProps> = ({
  className,
  projectData,
  localPoints,
  isShowDetails,
  place,
}) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [isPopupOpened, setIsPopupOpened] = useState<boolean>(false);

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
        <div className={classnames(st.wrapper, className)}>
          <ClaimPopup
            isPopupOpened={isPopupOpened}
            setIsPopupOpened={setIsPopupOpened}
            rewards={projectData.rewards}
            claim={claim}
          />

          <div className={st.content}>
            <Trop place={place} localPoints={localPoints} />

            {(projectData.projectInvestorInfo.curentPrizePool.whitelisting ||
              projectData.projectInvestorInfo.curentPrizePool.tokens.length >
                0) && (
              <>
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

                  <Tooltip
                    value="Claimable period has not started yet"
                    placement="top"
                    followCursor
                  >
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
                  {projectData.projectInvestorInfo.curentPrizePool.tokens
                    .length > 0 &&
                    projectData.projectInvestorInfo.curentPrizePool.tokens.map(
                      (rewardItem: RewardToken, ri) => (
                        <QuestLabelItem
                          key={ri}
                          title={rewardItem.symbol}
                          subTitle={rewardItem.amount}
                          image={rewardItem.logo}
                        />
                      ),
                    )}

                  {projectData.projectInvestorInfo.curentPrizePool
                    .whitelisting && <QuestLabelItem title={"WL"} />}
                </Box>

                <Button
                  className={st.button}
                  style="task"
                  size="task"
                  type="button"
                  loading={!isLoaded}
                  disabled={true}
                  onClick={() => setIsPopupOpened(true)}
                >
                  <Trans>Claim</Trans>
                </Button>
              </>
            )}

            {projectData.projectInvestorInfo &&
              projectData.projectInvestorInfo.rewardsTable &&
              projectData.projectInvestorInfo.rewardsTable.length > 0 && (
                <>
                  <Box mt={3} className={st.desctop}>
                    <PrizePool
                      data={projectData.projectInvestorInfo.rewardsTable}
                    />
                  </Box>

                  <Box className={st.mobile}>
                    <ShowMore isOpened={isShowDetails} hideBtn={true}>
                      <Box mt={3}>
                        <PrizePool
                          data={projectData.projectInvestorInfo.rewardsTable}
                        />
                      </Box>
                    </ShowMore>
                  </Box>
                </>
              )}
          </div>
        </div>
      )}
    </>
  );
};
