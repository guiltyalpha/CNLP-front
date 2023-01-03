import { useMemo } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";

import { Icon } from "@components";
import { ranksItems } from "@models";

import st from "./profit.module.css";

type Props = {
  level: string
}

export const Profit = ({
  level,
}: Props) => {
  const percent = useMemo(() => {
    const item = ranksItems.find(item => item.level === level);

    if(item) {
      return item.percent;
    }

    return 0;
  }, [level]);

  const ranks = useMemo(() => {
    return ranksItems.filter(item => +item.percent > percent).splice(0, 3);
  }, [percent]);

  return (
    <div className={ st.wrapper }>
      <Box className={ st.profit }>
        <Box className={ st.rank }>
          <Icon
            className={ st["rank-icon"] }
            name="loyalty-curve"
            height="64"
            width="46"
          />

          <Box
            component="p"
            className="c-font-32-36 c-font-grad c-inline-block"
            ml={ 1.2 }
          >{ level }</Box>

          <Box
            component="p"
            className="c-font-10-12 c-font-grad c-inline-block"
            ml={ 1.2 }
          >Rank</Box>
        </Box>

        <Box
          component="p"
          className={ classnames( st.text, "c-font-14-18 c-font-color") }
        >
          Max. referral profit <span className="c-font-color-3">{ percent }%</span> from group volume
        </Box>
      </Box>

      { ranks.length > 0 && (
        <Box className={ st.icon }>
          <Icon
            style={ { transform: "rotate(-90deg)" } }
            name="menu-select"
            size="24"
          />
        </Box>
      ) }

      <Box className={ st.ranks }>
        { ranks.map(item => (
          <div
            className={ st["rank-item"] }
            key={ item.id }
          >
            <p className="c-font-14-14 c-font-color-3">{ item.percent }%</p>
            <p className="c-font-8-8 c-font-color-3">Rank { item.level }</p>
          </div>
        )) }

        { ranks.length === 3 && (
          <div className={ st["rank-item"] }>
            <p className="c-font-14-14 c-font-color-3">...</p>
          </div>
        ) }
      </Box>
    </div>
  );
};
