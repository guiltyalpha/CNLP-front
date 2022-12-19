import classnames from "classnames";
import { Box } from "@mui/material";
import { Icon } from "@components";

import { ILoyaltyHeroItem } from "@models";

import st from "./item.module.css";

export const Item = ({
  text,
  icon,
  hideArrow,
}: ILoyaltyHeroItem) => {
  return (
    <div className={ st.item }>
      <Box mb={ 2 }>
        <Icon
          className="c-font-color-3"
          name={ icon }
          size="40"
        />
      </Box>

      <p className={ st.decor }>
        { !hideArrow && (
          <Icon
            style={ { transform: "rotate(-90deg)" }}
            name="menu-select"
            size="32"
          />
        ) }
      </p>

      <Box
        className="c-font-16-22 c-font-color"
        component="p"
        mt={ 2 }
      >{ text }</Box>
    </div>
  );
};
