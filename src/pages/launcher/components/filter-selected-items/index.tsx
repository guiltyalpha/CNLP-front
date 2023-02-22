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
  categoryValues: string[];
  networksValues: string[];
  statusValues: string[];
  setCategoryValues: React.Dispatch<React.SetStateAction<string[]>>;
  setNetworksValues: React.Dispatch<React.SetStateAction<string[]>>;
  setStatusValues: React.Dispatch<React.SetStateAction<string[]>>;
  handleCLearAllFilters: () => void;
}

export const FilterSelectedItems: FC<FilterSelectedItemsProps> = ({
  className,
  clearButtonLocation = EButtonLocation.START,
  categoryValues,
  networksValues,
  statusValues,
  setCategoryValues,
  setNetworksValues,
  setStatusValues,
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

          {categoryValues.length > 0 &&
            categoryValues.map(item => (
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
                      const newState = [...categoryValues];
                      const itemIndex = categoryValues.findIndex(
                        filter => filter === item,
                      );
                      newState.splice(itemIndex, 1);

                      setCategoryValues(newState);
                    }}
                  />
                </Box>
              </Button>
            ))}

          {networksValues.length > 0 &&
            networksValues.map(item => (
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
                      const newState = [...networksValues];
                      const itemIndex = networksValues.findIndex(
                        filter => filter === item,
                      );
                      newState.splice(itemIndex, 1);

                      setNetworksValues(newState);
                    }}
                  />
                </Box>
              </Button>
            ))}

          {statusValues.length > 0 &&
            statusValues.map(item => (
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
                      const newState = [...statusValues];
                      const itemIndex = statusValues.findIndex(
                        filter => filter === item,
                      );
                      newState.splice(itemIndex, 1);

                      setStatusValues(newState);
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
                <Trans>Reset filtres</Trans>
              </Box>
            </Button>
          )}
        </div>
      </Scroll>
    </section>
  );
};
