import { Box } from "@mui/system";
import classnames from "classnames";

import { Button } from "@components";

import st from "./available-referral-income.module.css";

export const AvailableReferralIncome = () => {
  return (
    <section className={ st.content }>
      <Box
        component="header"
        className={ st.header }
        mb={ 1.5 }
      >
        <p className="c-font-14-20 c-font-color">Available Referral Income</p>
      </Box>

      <Box
        component="p"
        className={ classnames(st.title, "c-font-grad c-font-32-36 c-inline-block") }
        mb={ 2 }
      >273.45AL <Box component="span" className="c-font-12-16" ml={ .5 }>+33.9 last month</Box></Box>

      <Button
        className={ st.button }
        style="task"
        size="task"
        type="button"
      >Claim</Button>
    </section>
  );
};
