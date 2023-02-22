import { useState, useMemo } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";

import { ISelect, ISelectItem } from "@models";
import { Button, Icon } from "@components";

import st from "./filter.module.css";

type Props = {
  className?: string;
  isDisabled?: boolean;
  selectedValues: string[];
  selectData: ISelect;
  handleSelectedValuesChange: React.Dispatch<React.SetStateAction<string[]>>;
};

export const FilterSelect = ({
  className,
  isDisabled = false,
  selectedValues,
  selectData,
  handleSelectedValuesChange,
}: Props) => {
  const [isOpened, setIsOpened] = useState<boolean>(false);

  const showList = useMemo(() => {
    if (isDisabled) {
      return false;
    }

    return isOpened;
  }, [isOpened, isDisabled]);

  const selectItems = useMemo(() => {
    const selectedValuesString = selectedValues.join(",");

    return selectData.items.map((item: ISelectItem) => ({
      ...item,
      isSelected: selectedValuesString.includes(item.value),
    }));
  }, [selectData, selectedValues]);

  const handleToogle = (value: string, status: boolean) => {
    const newState = [...selectedValues];

    if (status) {
      const itemIndex = selectedValues.findIndex(item => item === value);
      newState.splice(itemIndex, 1);

      handleSelectedValuesChange(newState);

      return;
    }

    newState.push(value);
    handleSelectedValuesChange(newState);
  };

  return (
    <section className={classnames(st.wrapper, className)}>
      <Button
        className={st["select-button"]}
        style="outlined"
        size="medium"
        disabled={isDisabled}
        onClick={() => setIsOpened(!isOpened)}
      >
        <Box className="c-flex-items-center">
          <Box className="c-font-16-20" mr={2}>
            {selectData.title}
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            mx={-0.5}
            my={-0.6}
            style={{ transform: isOpened ? "rotate(180deg)" : undefined }}
          >
            <Icon name="menu-select" size="24" />
          </Box>
        </Box>
      </Button>

      {showList && (
        <section className={st["menu-wrapper"]}>
          <div
            className={st.closer}
            onClick={() => setIsOpened(!isOpened)}
          ></div>

          <div className={st.content}>
            <ul className={st.items}>
              {selectItems.length > 0 &&
                selectItems.map(item => (
                  <li className={st.item} key={item.id}>
                    <button
                      className={classnames(st.button, {
                        [st.active]: item.isSelected,
                      })}
                      onClick={() => handleToogle(item.value, item.isSelected)}
                    >
                      <Box className="c-font-16-22" mr={2}>
                        {item.title}
                      </Box>

                      {item.isSelected && (
                        <Box className={classnames(st.icon)} ml="auto">
                          <Icon name="check-mark" size="18" />
                        </Box>
                      )}
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        </section>
      )}
    </section>
  );
};

FilterSelect.defaultProps = {
  isDisabled: false,
} as Partial<Props>;
