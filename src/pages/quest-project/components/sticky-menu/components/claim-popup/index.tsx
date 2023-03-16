import { FC, useMemo } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Icon, Modal, Button, QuestLabelItem } from "@components";
import { StickyMenuInvestorInfo, RewardToken } from "@models";

import accountImg from "@assets/images/account/account.png";

import st from "./claim-popup.module.css";

type Props = {
  isPopupOpened: boolean;
  userData: StickyMenuInvestorInfo;
  isLoaded: boolean;
  campaingName: string;
  setIsPopupOpened: React.Dispatch<React.SetStateAction<boolean>>;
  claim: () => void;
};

export const ClaimPopup: FC<Props> = ({
  isPopupOpened,
  userData,
  isLoaded,
  campaingName,
  setIsPopupOpened,
  claim,
}) => {
  const place = useMemo(() => {
    if (userData.place) {
      return userData.place;
    }

    return "-";
  }, [userData]);

  const whitelisting = useMemo(() => {
    if (userData.currentPrizePool.whitelisting) {
      return userData.currentPrizePool.whitelisting;
    }

    return null;
  }, [userData]);

  const tokens = useMemo(() => {
    if (userData.currentPrizePool.tokens) {
      return userData.currentPrizePool.tokens;
    }

    return [];
  }, [userData]);

  return (
    <>
      {isPopupOpened && (
        <Modal
          isOpen={true}
          handleClose={() => {
            setIsPopupOpened(false);
          }}
        >
          <section className={st.wrapper}>
            <header className={st.header}>
              <Box
                className={classnames(
                  st.title,
                  "c-font-24-26 c-fw-500 c-font-color",
                )}
                component="p"
              >
                <Trans>Claim</Trans>
              </Box>

              <Button
                className="c-font-color"
                style="icon"
                type="button"
                onClick={() => {
                  setIsPopupOpened(false);
                }}
              >
                <Icon name="menu-close" size="24" />
              </Button>
            </header>

            <div className={st.content}>
              <Box className={classnames(st.soc)} mb={3}>
                <img width="160" height="160" src={accountImg} />

                <div className={st.decor} />
              </Box>

              <Box className="c-font-20-24 c-font-color" component="p" mb={3}>
                <Trans>Congrats!</Trans> 🎉 <Trans>Campaign</Trans> "
                {campaingName}" <Trans>ended. You took</Trans> {place}th{" "}
                <Trans>place and earned:</Trans>
              </Box>

              {(whitelisting || tokens.length > 0) && (
                <Box className={st.info} mb={3}>
                  {tokens.length > 0 &&
                    tokens.map((rewardItem: RewardToken) => (
                      <QuestLabelItem
                        key={rewardItem.symbol}
                        title={rewardItem.amount}
                        subTitle={rewardItem.symbol}
                        image={rewardItem.logo}
                      />
                    ))}

                  {whitelisting && <QuestLabelItem title={"WL"} />}
                </Box>
              )}

              <footer className={st.footer}>
                <Button
                  className={classnames(st.butt, "c-font-color")}
                  style="colorfull"
                  size="medium"
                  type="button"
                  loading={!isLoaded}
                  disabled={!isLoaded}
                  onClick={() => {
                    claim();
                  }}
                >
                  <Box className="c-font-16-20 c-fw-500">
                    <Trans>Claim</Trans>
                  </Box>
                </Button>
              </footer>
            </div>
          </section>
        </Modal>
      )}
    </>
  );
};
