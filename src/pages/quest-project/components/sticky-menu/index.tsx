import { useState, useMemo, FC } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { t, Trans } from "@lingui/macro";
import { useContextSelector } from "use-context-selector";
import { DateTime } from "luxon";

import { ILoyaltyProject, RewardToken, LoyaltyProjectStatuses } from "@models";
import { AppContext } from "@context";
import { Tooltip, Button, QuestLabelItem, ShowMore } from "@components";
import { LoggerService, HelperService } from "@services";
import { loyaltyService } from "@api";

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
  const [isLocalyClaimed, setIsLocalyClaimed] = useState<boolean>(false);

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const isClaimAvailable = useMemo(() => {
    const claimStart = projectData.claimingStartAt
      ? DateTime.fromISO(projectData.claimingStartAt).toUTC().toMillis()
      : null;
    const claimEnd = projectData.claimingEndAt
      ? DateTime.fromISO(projectData.claimingEndAt).toUTC().toMillis()
      : null;

    if (claimStart && claimEnd) {
      const today = DateTime.now().toUTC().toMillis();

      return claimStart <= today && today < claimEnd;
    }

    return false;
  }, [projectData]);

  const isDisabled = useMemo(() => {
    if (!accountInfo?.connected) {
      return true;
    }

    if (isLocalyClaimed) {
      return true;
    }

    if (!isLoaded) {
      return true;
    }

    if (projectData.projectInvestorInfo.isClaimed) {
      return true;
    }

    if (!isClaimAvailable) {
      return true;
    }

    return false;
  }, [accountInfo, isClaimAvailable, projectData, isLoaded, isLocalyClaimed]);

  const btnTooltip = useMemo(() => {
    if (!isClaimAvailable) {
      return t({
        id: "Claiming will be available after the end of the quest. Secure higher place in the scoreboard by getting more points.",
        message:
          "Claiming will be available after the end of the quest. Secure higher place in the scoreboard by getting more points.",
      });
    }

    if (projectData.projectInvestorInfo.isClaimed || isLocalyClaimed) {
      return t({
        id: "Prize was claimed successfully",
        message: "Prize was claimed successfully",
      });
    }

    return "";
  }, [isDisabled, isClaimAvailable, accountInfo, projectData, isLocalyClaimed]);

  const pointsToNextLevel = useMemo(() => {
    if (projectData.projectInvestorInfo.nextPrizePool?.pointsToNextLevel) {
      return projectData.projectInvestorInfo.nextPrizePool.pointsToNextLevel;
    }

    return "";
  }, [projectData]);

  const projectRewards = useMemo(() => {
    if (
      projectData.projectInvestorInfo.nextPrizePool &&
      projectData.projectInvestorInfo.nextPrizePool.rewards
    ) {
      return projectData.projectInvestorInfo.nextPrizePool.rewards;
    }

    return "";
  }, [projectData]);

  const claim = async () => {
    try {
      setIsLoaded(false);

      const data = {
        linkTitle: projectData.linkTitle,
        currentPrizePool: projectData.projectInvestorInfo.currentPrizePool,
      };

      await loyaltyService.postClaim(data);
      setIsLocalyClaimed(true);
      setIsPopupOpened(false);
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
            userData={projectData.projectInvestorInfo}
            campaingName={projectData.name}
            isLoaded={isLoaded}
            setIsPopupOpened={setIsPopupOpened}
            claim={claim}
          />

          <div className={st.content}>
            <Trop place={place} localPoints={localPoints} />

            {(projectData.projectInvestorInfo.currentPrizePool.whitelisting ||
              projectData.projectInvestorInfo.currentPrizePool.tokens.length >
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
                  <Trans>Your current reward</Trans>

                  <Tooltip
                    value={
                      !isClaimAvailable
                        ? t({
                            id: "The higher your place in the scoreboard the bigger is the prize. Get more points by completing tasks to get higher place.",
                            message:
                              "The higher your place in the scoreboard the bigger is the prize. Get more points by completing tasks to get higher place.",
                          })
                        : t({
                            id: "Your current prize pool that is relevant to the place in Scoreboard",
                            message:
                              "Your current prize pool that is relevant to the place in Scoreboard",
                          })
                    }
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
                  {projectData.projectInvestorInfo.currentPrizePool.tokens
                    .length > 0 &&
                    projectData.projectInvestorInfo.currentPrizePool.tokens.map(
                      (rewardItem: RewardToken) => (
                        <QuestLabelItem
                          key={rewardItem.symbol}
                          title={rewardItem.amount}
                          subTitle={rewardItem.symbol}
                          image={rewardItem.logo}
                        />
                      ),
                    )}

                  {projectData.projectInvestorInfo.currentPrizePool
                    .whitelisting && <QuestLabelItem title={"WL"} />}
                </Box>

                {accountInfo?.connected &&
                  projectData.status !== LoyaltyProjectStatuses.Soon &&
                  projectData.projectInvestorInfo.earnedPoints === 0 && (
                    <Box
                      className="c-font-16-22 c-fw-500 c-font-color c-text-center"
                      component="p"
                      mb={3}
                    >
                      <Trans>
                        You don’t have any prizes yet. Go and do tasks to get a
                        place in Scoreboard and earn rewards
                      </Trans>
                    </Box>
                  )}

                {accountInfo?.connected &&
                  place !== 1 &&
                  projectRewards &&
                  pointsToNextLevel && (
                    <Box
                      className="c-font-16-22 c-fw-500 c-font-color c-text-center"
                      component="p"
                      mb={3}
                    >
                      <Trans>You need to</Trans>{" "}
                      <span className="c-font-color-3">
                        {pointsToNextLevel}
                      </span>{" "}
                      <Trans>more to get</Trans>{" "}
                      <span className="c-font-color-3">{projectRewards}</span>
                    </Box>
                  )}

                <Tooltip value={btnTooltip} placement="top" followCursor>
                  <Box>
                    <Button
                      className={st.button}
                      style="task"
                      size="task"
                      type="button"
                      loading={!isLoaded}
                      disabled={isDisabled}
                      onClick={() => setIsPopupOpened(true)}
                    >
                      <Trans>Claim</Trans>
                    </Button>
                  </Box>
                </Tooltip>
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
