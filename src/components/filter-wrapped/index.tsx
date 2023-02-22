import { FC, useState, useMemo } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { IFilterData, IFilterItem } from "@models";
import {
  Scroll,
  Button,
  Icon,
  Portal,
  ShowMoreSelect,
  FilterSelectedItems,
} from "@components";

import st from "./filter-wrapped.module.css";

type FilterWrappedProps = {
  filtersData: IFilterData[];
  isDisabled?: boolean;
  wrapperId: string;
  activeFilters: IFilterItem[];
  handleClearAll: () => void;
  handleClearSingle: (item: IFilterItem) => void;
  handleFiltersDataChange: () => void;
};

export const FilterWrapped: FC<FilterWrappedProps> = ({
  filtersData,
  isDisabled = false,
  wrapperId,
  activeFilters,
  handleClearAll,
  handleClearSingle,
  handleFiltersDataChange,
}) => {
  const [isOpened, setIsOpened] = useState<boolean>(false);

  const showList = useMemo(() => {
    if (isDisabled) {
      return false;
    }

    return isOpened;
  }, [isOpened, isDisabled]);

  const handleSelectFilter = (item: IFilterItem) => {
    if (!filtersData) {
      return;
    }

    try {
      filtersData.forEach((filterData: IFilterData) => {
        filterData.items.forEach((filterItem: IFilterItem) => {
          if (filterItem.title === item.title) {
            filterItem.status = !item.status;
            throw filterItem;
          }
        });
      });
    } catch (filterItem) {
      handleFiltersDataChange();
    }
  };

  return (
    <section className={st.wrapper}>
      <Button
        className={st["filter-button"]}
        style="secondary"
        size="small"
        disabled={isDisabled}
        onClick={() => setIsOpened(!isOpened)}
      >
        <>
          {activeFilters.length > 0 && (
            <p
              className={classnames(
                st["active-filters"],
                "c-font-12-16 c-font-color-11",
              )}
            >
              {activeFilters.length}
            </p>
          )}

          <Box className="c-flex-items-center">
            <Icon name="filter" size="24" />
          </Box>
        </>
      </Button>

      {showList && (
        <Portal wrapperId={wrapperId}>
          <section className={st["menu-wrapper"]}>
            <header className={classnames(st.header, "c-font-color")}>
              <p className="c-font-20-24 c-fw-500">
                <Trans>Filtres</Trans>
              </p>

              <button
                className={st.close}
                type="button"
                onClick={() => setIsOpened(!isOpened)}
              >
                <Icon
                  className="c-font-color"
                  name="menu-close"
                  height="20"
                  width="20"
                />
              </button>
            </header>

            <section className={st["content-wrapper"]}>
              <Scroll>
                <div className={st.content}>
                  {/* {activeFilters.length > 0 && !isDisabled && (
                    <FilterSelectedItems
                      items={activeFilters}
                      handleClearAll={handleClearAll}
                      handleClearSingle={handleClearSingle}
                    />
                  )} */}

                  {filtersData.map(filter => (
                    <ShowMoreSelect
                      key={filter.id}
                      title={filter.title}
                      items={filter.items}
                      handleSelect={handleSelectFilter}
                    />
                  ))}
                </div>
              </Scroll>
            </section>

            <footer className={st.footer}>
              <Button
                className={st["footer-button"]}
                style="primary"
                size="small"
                onClick={() => setIsOpened(false)}
              >
                <Trans>Show Results</Trans>
              </Button>
            </footer>
          </section>
        </Portal>
      )}
    </section>
  );
};
