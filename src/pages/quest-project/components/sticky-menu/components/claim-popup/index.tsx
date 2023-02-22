import { FC } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Icon, Modal, Button, QuestLabelItem } from "@components";
import { Rewards, RewardToken } from "@models";

import accountImg from "@assets/images/account/account.png";

import st from "./claim-popup.module.css";

type Props = {
  isPopupOpened: boolean;
  rewards: Rewards;
  setIsPopupOpened: React.Dispatch<React.SetStateAction<boolean>>;
  claim: () => Promise<void>;
};

export const ClaimPopup: FC<Props> = ({
  isPopupOpened,
  rewards,
  setIsPopupOpened,
  claim,
}) => {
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

              <Box className="c-font-20-24 c-font-color" component="p" mb={1}>
                <Trans>Congrats!</Trans> 🎉 <Trans>Campaing</Trans> " "{" "}
                <Trans>ended. You took</Trans> 7th{" "}
                <Trans>place and earned:</Trans>
              </Box>

              {(rewards.whitelisting || rewards.tokens.length > 0) && (
                <Box className={st.info} mb={3}>
                  {rewards.tokens.length > 0 &&
                    rewards.tokens.map((rewardItem: RewardToken, ri) => (
                      <QuestLabelItem
                        key={ri}
                        title={rewardItem.amount}
                        subTitle={rewardItem.symbol}
                        image={rewardItem.logo}
                      />
                    ))}

                  {rewards.whitelisting && <QuestLabelItem title={"WL"} />}
                </Box>
              )}

              <footer className={st.footer}>
                <Button
                  className={classnames(st.butt, "c-font-color")}
                  style="colorfull"
                  size="medium"
                  type="button"
                  onClick={() => {
                    claim();
                    setIsPopupOpened(false);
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
