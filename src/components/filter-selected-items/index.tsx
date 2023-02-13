import { FC } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Icon, Button, Scroll } from "@components";
import { IFilterItem, EButtonLocation } from "@models";

import st from "./filter-selected-items.module.css";

interface indexProps {
  className?: string;
  items: IFilterItem[];
  clearButtonLocation?: EButtonLocation;
  handleClearAll: () => void;
  handleClearSingle: (item: IFilterItem) => void;
}

export const FilterSelectedItems: FC<indexProps> = ({
  className,
  items,
  clearButtonLocation = EButtonLocation.START,
  handleClearAll,
  handleClearSingle,
}) => {
  return (
    <section className={classnames(st.wrapper, className)}>
      <Scroll overflowBehavior={{ x: "scroll", y: "hidden" }} type="table">
        <div className={st.items}>
          {clearButtonLocation === EButtonLocation.START && (
            <Button
              className={st["button-clear"]}
              style="ghost"
              size="small"
              onClick={handleClearAll}
            >
              <Box className="c-font-14-18 c-font-color-3">
                <Trans>Reset filtres</Trans>
              </Box>
            </Button>
          )}

          {items.map(item => (
            <Button
              className={st.button}
              style="checked"
              size="medium"
              key={item.id}
            >
              <Box className={st["button-content"]}>
                <p className={classnames(st["item-text"], "c-font-14-18")}>
                  {item.title}
                </p>

                <Icon
                  name="menu-close"
                  height="16"
                  width="16"
                  onClick={() => handleClearSingle(item)}
                />
              </Box>
            </Button>
          ))}

          {clearButtonLocation === EButtonLocation.END && (
            <Button
              className={st["button-clear"]}
              style="ghost"
              size="small"
              onClick={handleClearAll}
            >
              <Box className="c-font-14-18 c-font-color-3">
                <Trans>Reset filtres</Trans>
              </Box>
            </Button>
          )}
        </div>
      </Scroll>
    </section>
  );
};
