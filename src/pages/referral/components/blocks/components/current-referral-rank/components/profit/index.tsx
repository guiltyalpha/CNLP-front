import { Box } from "@mui/system";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Icon } from "@components";
import { ReferralRanksRule } from "@models";

import st from "./profit.module.css";

type Props = {
  currentRank: ReferralRanksRule | null;
  nextRanks: ReferralRanksRule[];
};

export const Profit = ({ currentRank, nextRanks }: Props) => {
  return (
    <div className={st.wrapper}>
      {currentRank && currentRank.name && (
        <Box className={st.profit}>
          <Box className={st.rank}>
            <Icon
              className={st["rank-icon"]}
              name="loyalty-curve"
              height="64"
              width="46"
            />

            <Box
              component="p"
              className="c-font-32-36 c-font-grad c-inline-block"
              ml={1.2}
            >
              {currentRank.name}
            </Box>

            <Box
              component="p"
              className="c-font-10-12 c-font-grad c-inline-block"
              ml={1.2}
            >
              <Trans>Rank</Trans>
            </Box>
          </Box>

          <Box
            component="p"
            className={classnames(st.text, "c-font-14-18 c-font-color")}
          >
            <Trans>Max. referral profit</Trans>{" "}
            <Box mr={1} component="span" className="c-font-color-3">
              {currentRank.profit}%
            </Box>
            <Trans>from group volume</Trans>
          </Box>
        </Box>
      )}

      {nextRanks.length > 0 && (
        <Box className={st.icon}>
          <Icon
            style={{ transform: "rotate(-90deg)" }}
            name="menu-select"
            size="24"
          />
        </Box>
      )}

      <Box className={st.ranks}>
        {nextRanks.map((item: ReferralRanksRule) => (
          <div className={st["rank-item"]} key={item.name}>
            <p className="c-font-14-14 c-font-color-3">{item.profit}%</p>
            <p className="c-font-8-8 c-font-color-3">Rank {item.name}</p>
          </div>
        ))}

        {nextRanks.length === 3 && (
          <div className={st["rank-item"]}>
            <p className="c-font-14-14 c-font-color-3">...</p>
          </div>
        )}
      </Box>
    </div>
  );
};
