import { useState, useMemo } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";

import { IFilterData } from "@models";
import { Scroll, Button, Icon, Portal } from "@components";

import { FilterGroup } from "./filter-group";

import st from "./filter-wrapped.module.css";

type Props = {
  filtersData: IFilterData[]
  isDisabled?: boolean
  handleFiltersDataChange: any
  wrapperId: string
}

export const FilterWrapped = ({
  filtersData,
  isDisabled,
  handleFiltersDataChange,
  wrapperId,
}: Props) => {
  const [isOpened, setIsOpened] = useState<boolean>(false);

  const showList = useMemo(() => {
    if(isDisabled) {
      return false;
    }

    return isOpened;
  }, [isOpened, isDisabled]);

  return (
    <section className={ st.wrapper }>
      <Button
        className={ st["filter-button"] }
        style="secondary"
        size="small"
        disabled={ isDisabled }
        onClick={ () => setIsOpened(!isOpened) }
      >
        <Box className="c-flex-items-center">
          <Icon
            name="filter"
            size="18"
          />

          <Box
            className="c-font-16-20"
            ml={ 1 }
          >Filter</Box>
        </Box>
      </Button>

      { showList && (
        <Portal wrapperId={ wrapperId }>
          <section className={ st["menu-wrapper"] }>
            <header className={ classnames(st.header, "c-font-color") }>
              <p className="c-font-20-24 c-fw-500">Filter</p>

              <button
                className={ st.close }
                type="button"
                onClick={ () => setIsOpened(!isOpened) }
              >
                <Icon
                  className="c-font-color"
                  name="menu-close"
                  height="20"
                  width="20"
                />
              </button>
            </header>

            <section className={ st["content-wrapper"] }>
              <Scroll
                overflow-behavior="{ x: 'h', y: 's' }"
              >
                <div className={ st.content }>
                  { filtersData.map(filter => (
                    <FilterGroup
                      key={ filter.id }
                      filterData={ filter }
                      handleFiltersDataChange={ handleFiltersDataChange }
                    />
                  )) };
                </div>
              </Scroll>
            </section>

            <footer className={ st["footer"] }>
              <Button
                className={ st["footer-button"]}
                style="primary"
                size="small"
                onClick={ () => setIsOpened(false) }
              >
                Show Results
              </Button>
            </footer>
          </section>
        </Portal>
      ) }
    </section>
  );
};

FilterWrapped.defaultProps = {
  isDisabled: false
} as Partial<Props>;
