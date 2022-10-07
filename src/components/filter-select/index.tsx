import { useState, useMemo } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";

import { IFilterItem, IFilterData } from "@models";
import { Button, Icon } from "@components";

import st from "./filter.module.css";

type Props = {
  filterData: IFilterData
  isDisabled?: boolean
  handleFiltersDataChange: any
}

export const FilterSelect = ({
  filterData,
  isDisabled,
  handleFiltersDataChange,
}: Props) => {
  const [isOpened, setIsOpened] = useState<boolean>(false);

  const showList = useMemo(() => {
    if(isDisabled) {
      return false;
    }

    return isOpened;
  }, [isOpened, isDisabled]);

  const handleSelectFilter = (item: IFilterItem) => {
    try {
      filterData.items.forEach((filterItem: IFilterItem) => {
        if(filterItem.title === item.title) {
          filterItem.status = !filterItem.status;

          throw(true);
        }
      });
    } catch (error) {
      handleFiltersDataChange(filterData);
    }
  };

  return (
    <section className={ st.wrapper }>
      <Button
        className={ st["select-button"] }
        style="outlined"
        size="small"
        disabled={ isDisabled }
        onClick={ () => setIsOpened(!isOpened) }
      >
        <Box className="c-flex-items-center">
          <Box
            className="c-font-16-20"
            mr={ 2 }
          >{ filterData.title }</Box>

          <Box
            sx={ { display: "flex", alignItems: "center", justifyContent: "center" } }
            mx={ -.5 }
            my={ -.6 }
            style={ { transform: isOpened ? "rotate(180deg)" : undefined } }
          >
            <Icon
              name="menu-select"
              size="24"
            />
          </Box>
        </Box>
      </Button>

      { showList && (
        <section className={ st["menu-wrapper"] }>
          <div
            className={ st.closer }
            onClick={ () => setIsOpened(!isOpened) }
          ></div>

          <div className={ st.content }>
            <ul className={ st.items }>
              { filterData.items.length > 0 && filterData.items.map(( item ) => (
                <li
                  className={ st.item }
                  key={ item.id }
                >
                  <Button
                    className={ st.button }
                    style="ghost"
                    size="small"
                    onClick={ () => handleSelectFilter(item) }
                  >
                    <Box className={ classnames({ "c-font-color-3": item.status }, "c-flex-items-center") }>
                      <Box
                        className="c-font-16-20 c-fw-400"
                        mr={ 2 }
                      >{ item.title }</Box>

                      { item.status && (
                        <Box
                          className="c-flex-items-center"
                          ml="auto"
                        >
                          <Icon
                            name="check-mark"
                            size="16"
                          />
                        </Box>
                      ) }
                    </Box>
                  </Button>
                </li>
              ) )}
            </ul>
          </div>
        </section>
      ) }
    </section>
  );
};

FilterSelect.defaultProps = {
  isDisabled: false
} as Partial<Props>;
