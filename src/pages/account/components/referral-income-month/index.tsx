import { useState } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";

import { CustomAreaChart } from "@components";
import { ChartData } from "@models";

import st from "./referral-income.module.css";

export const ReferralIncome = () => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [data, setData] = useState<ChartData[]>([
    {
      name: "Dec",
      value: 20
    },
    {
      name: "Jan",
      value: 45
    },
    {
      name: "Feb",
      value: 55
    },
    {
      name: "Mar",
      value: 68
    },
    {
      name: "Apr",
      value: 45
    },
    {
      name: "May",
      value: 50
    },
    {
      name: "Jun",
      value: 56
    },
    {
      name: "Jul",
      value: 32
    },
    {
      name: "Aug",
      value: 20
    },
    {
      name: "Sep",
      value: 25
    },
    {
      name: "Oct",
      value: 40
    },
    {
      name: "Nov",
      value: 50
    },
  ]);

  return (
    <section className={ st.content }>
      <Box
        component="header"
        className={ st.header }
        mb={ 1.5 }
      >
        <p className="c-font-14-20 c-font-color">Referral Income by Month</p>
      </Box>

      <Box className={ st.cont } mb={ 1 }>
        <p className={ classnames(st.title, "c-font-grad c-font-32-36 c-inline-block") }>74.53AL <Box component="span" className="c-font-12-16" ml={ .5 }>average/month</Box></p>
      </Box>

      <CustomAreaChart
        isLoaded={ isLoaded }
        data={ data }
        xDataKey="name"
        yDataKey="value"
        height={ 136 }
        label="AL"
        xTickLine={ false }
        yTickLine={ false }
        mirrorY={ false }
      />
    </section>
  );
};
