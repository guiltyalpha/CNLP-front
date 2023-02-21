import { useMemo } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";
import { Link } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { IALoyaltyProjects } from "@models";

import st from "./alphaloyalty-income.module.css";

export const AlphaLoyaltyIncome = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const alphaLoyalty: number = useMemo(() => {
    if (accountInfo?.referralInfo?.alphaLoyaltyIncome.alphaLoyalty) {
      return accountInfo.referralInfo.alphaLoyaltyIncome.alphaLoyalty;
    }

    return 0;
  }, [accountInfo]);

  const totalProjects: number = useMemo(() => {
    if (accountInfo?.referralInfo?.alphaLoyaltyIncome.totalProjects) {
      return accountInfo.referralInfo.alphaLoyaltyIncome.totalProjects;
    }

    return 0;
  }, [accountInfo]);

  const totalTasks: number = useMemo(() => {
    if (accountInfo?.referralInfo?.alphaLoyaltyIncome.totalTasks) {
      return accountInfo.referralInfo.alphaLoyaltyIncome.totalTasks;
    }

    return 0;
  }, [accountInfo]);

  const loyaltyProjects: IALoyaltyProjects[] = useMemo(() => {
    if (accountInfo?.referralInfo?.alphaLoyaltyIncome.loyaltyProjects) {
      return accountInfo.referralInfo.alphaLoyaltyIncome.loyaltyProjects;
    }

    return [];
  }, [accountInfo]);

  return (
    <section className={st.content}>
      <Box component="header" className={st.header} mb={1.5}>
        <p className="c-font-14-20 c-font-color">AlphaQuest Income</p>

        <Link
          to="/quest?page=1&trending=trending&status=active"
          className={classnames(st.link, "c-font-14-20")}
        >
          <Trans>All projects</Trans>
        </Link>
      </Box>

      <Box className={st.cont}>
        <p className="c-font-grad c-font-32-36 c-inline-block">
          {alphaLoyalty} AQ
        </p>

        {totalProjects === 0 ? (
          <p className="c-font-14-20 c-font-color">
            <Trans>You haven't started yet</Trans>
          </p>
        ) : (
          <p className="c-font-14-20 c-font-color">
            <Trans>You did</Trans> {totalTasks} <Trans>Tasks in</Trans>{" "}
            {totalProjects} <Trans>Projects</Trans>
          </p>
        )}

        {loyaltyProjects.length > 0 ? (
          <>
            <Box
              component="p"
              className="c-font-14-20 c-font-color-3"
              mt={2}
              mb={1}
            >
              <Trans>Top 3 projects</Trans>
            </Box>

            <Box className={st.info}>
              {loyaltyProjects.map((project: IALoyaltyProjects) => (
                <Box
                  className={st["info-item"]}
                  key={project.loyaltyProjectsName}
                >
                  <p
                    className={classnames(
                      st["info-item-title"],
                      "c-font-12-16 c-font-color",
                    )}
                  >
                    {project.loyaltyProjectsName}
                  </p>

                  <div className={st["info-decor"]} />

                  <p className="c-font-12-16 c-font-color c-nowrap c-text-right">
                    {project.amount} AQ
                  </p>
                </Box>
              ))}
            </Box>
          </>
        ) : (
          <Box component="p" className="c-font-14-20 c-font-color-3" mt={2}>
            <Trans>The best projects will be shown here</Trans>
          </Box>
        )}
      </Box>
    </section>
  );
};
