import { FC } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Icon, Button, Scroll } from "@components";
import { EButtonLocation } from "@models";

import st from "./filter-selected-items.module.css";

interface FilterSelectedItemsProps {
  className?: string;
  clearButtonLocation?: EButtonLocation;
  campaingsValues: string[];
  rewardsValues: string[];
  statusesValues: string[];
  setCampaingsValues: React.Dispatch<React.SetStateAction<string[]>>;
  setRewardsValues: React.Dispatch<React.SetStateAction<string[]>>;
  setStatusesValues: React.Dispatch<React.SetStateAction<string[]>>;
  handleCLearAllFilters: () => void;
}

export const FilterSelectedItems: FC<FilterSelectedItemsProps> = ({
  className,
  clearButtonLocation = EButtonLocation.START,
  campaingsValues,
  rewardsValues,
  statusesValues,
  setCampaingsValues,
  setRewardsValues,
  setStatusesValues,
  handleCLearAllFilters,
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
              onClick={handleCLearAllFilters}
            >
              <Box className="c-font-14-18 c-font-color-3">
                <Trans>Reset filtres</Trans>
              </Box>
            </Button>
          )}

          {campaingsValues.length > 0 &&
            campaingsValues.map(item => (
              <Button
                className={st.button}
                style="checked"
                size="medium"
                key={item}
              >
                <Box className={st["button-content"]}>
                  <p className={classnames(st["item-text"], "c-font-14-18")}>
                    {item}
                  </p>

                  <Icon
                    name="menu-close"
                    height="16"
                    width="16"
                    onClick={() => {
                      const newState = [...campaingsValues];
                      const itemIndex = campaingsValues.findIndex(
                        filter => filter === item,
                      );
                      newState.splice(itemIndex, 1);

                      setCampaingsValues(newState);
                    }}
                  />
                </Box>
              </Button>
            ))}

          {rewardsValues.length > 0 &&
            rewardsValues.map(item => (
              <Button
                className={st.button}
                style="checked"
                size="medium"
                key={item}
              >
                <Box className={st["button-content"]}>
                  <p className={classnames(st["item-text"], "c-font-14-18")}>
                    {item}
                  </p>

                  <Icon
                    name="menu-close"
                    height="16"
                    width="16"
                    onClick={() => {
                      const newState = [...rewardsValues];
                      const itemIndex = rewardsValues.findIndex(
                        filter => filter === item,
                      );
                      newState.splice(itemIndex, 1);

                      setRewardsValues(newState);
                    }}
                  />
                </Box>
              </Button>
            ))}

          {statusesValues.length > 0 &&
            statusesValues.map(item => (
              <Button
                className={st.button}
                style="checked"
                size="medium"
                key={item}
              >
                <Box className={st["button-content"]}>
                  <p className={classnames(st["item-text"], "c-font-14-18")}>
                    {item}
                  </p>

                  <Icon
                    name="menu-close"
                    height="16"
                    width="16"
                    onClick={() => {
                      const newState = [...statusesValues];
                      const itemIndex = statusesValues.findIndex(
                        filter => filter === item,
                      );
                      newState.splice(itemIndex, 1);

                      setStatusesValues(newState);
                    }}
                  />
                </Box>
              </Button>
            ))}

          {clearButtonLocation === EButtonLocation.END && (
            <Button
              className={st["button-clear"]}
              style="ghost"
              size="small"
              onClick={handleCLearAllFilters}
            >
              <Box className="c-font-14-18 c-font-color-3">
                <Trans>Reset filters</Trans>
              </Box>
            </Button>
          )}
        </div>
      </Scroll>
    </section>
  );
};
