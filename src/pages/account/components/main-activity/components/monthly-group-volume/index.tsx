import { useState } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";

import { Button, Icon } from "@components";

import { Progress } from "./components/progress";

import st from "./monthly-group-volume.module.css";

export const MonthlyGroupVolume = () => {
  const [activeFilter, setActiveFilter] = useState<string>("Top 5 groups");

  return (
    <section className={ st.content }>
      <Box
        component="header"
        className={ st.header }
        mb={ 1.5 }
      >
        <p className="c-font-14-20 c-font-color">Monthly Group Volume</p>
      </Box>

      <Box
        component="p"
        className={ classnames(st.title, "c-font-grad c-font-32-36 c-inline-block") }
      >3,750 Referrals</Box>
      <Box
        component="p"
        className="c-font-14-20 c-font-color"
        mb={ 2 }
      >Monthly group tokens 847.5AL</Box>

      <Box className={ st.cont } mb={ 2 }>
        <Box
          className={ st.filter }
          mb={ 2 }
        >
          <button
            className={ classnames(st["filter-item"], { [st["filter-item-active"]]: activeFilter === "Top 5 groups" }, "c-font-12-18") }
            onClick={ () => setActiveFilter("Top 5 groups") }
          >
            Top 5 groups
          </button>

          <button
            className={ classnames(st["filter-item"], { [st["filter-item-active"]]: activeFilter === "All groups" }, "c-font-12-18") }
            onClick={ () => setActiveFilter("All groups") }
          >
            All groups
          </button>
        </Box>

        <Progress
          users={ 328 }
          score={ 99.4 }
          progress={ 35 }
          label="A"
        />
      </Box>

      <Button
        className={ st.button }
        style="task"
        size="task"
        type="button"
      >
        <>
          <Icon
            style={ { transform: "rotate(45deg)" } }
            name="menu-close"
            size="16"
          />

          <Box component="span" ml={ 1 }>Invite Referrals</Box>
        </>
      </Button>
    </section>
  );
};
