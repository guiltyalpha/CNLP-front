import { useMemo } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";
import { DateTime } from "luxon";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { CustomAreaChart, Icon } from "@components";
import { IReferralInfoHistory } from "@models";

import st from "./referral-income.module.css";

export const ReferralIncome = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const avarageByMounth = useMemo(() => {
    if (accountInfo?.referralInfo?.referralIncomeByMounth.avarageByMounth) {
      return accountInfo.referralInfo.referralIncomeByMounth.avarageByMounth;
    }

    return 0;
  }, [accountInfo]);

  const referralIncomeByMounth = useMemo(() => {
    if (
      accountInfo?.referralInfo?.referralIncomeByMounth.referralIncomeByMounth
    ) {
      const data =
        accountInfo.referralInfo.referralIncomeByMounth.referralIncomeByMounth.map(
          (item: IReferralInfoHistory) => ({
            name: DateTime.fromISO(`${item.createdAt}`)
              .toUTC()
              .toFormat(`${"MMM"}`),
            value: item.amount,
          }),
        );

      return data;
    }

    return [];
  }, [accountInfo]);

  return (
    <section className={st.content}>
      <Box component="header" className={st.header} mb={1.5}>
        <p className="c-font-14-20 c-font-color">
          <Trans>Referral Income by Month</Trans>
        </p>
      </Box>

      <Box className={st.cont} mb={1}>
        <p
          className={classnames(
            st.title,
            "c-font-grad c-font-32-36 c-inline-block",
          )}
        >
          {avarageByMounth} AQ{" "}
          <Box component="span" className="c-font-12-16" ml={0.5}>
            <Trans>average/month</Trans>
          </Box>
        </p>
      </Box>

      {referralIncomeByMounth.length === 0 ? (
        <Box ml={-0.5} mb={1} className={st.dec}>
          <Icon
            name="empty-graph"
            width="302"
            height="106"
            style={{ maxWidth: "100%" }}
          />
        </Box>
      ) : (
        <CustomAreaChart
          data={referralIncomeByMounth}
          xDataKey="name"
          yDataKey="value"
          height={136}
          label="AQ"
          xTickLine={false}
          yTickLine={false}
          mirrorY={false}
          isLoaded={true}
        />
      )}
    </section>
  );
};
