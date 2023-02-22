import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { IFilterData, IFilterItem } from "@models";
import { Button, Icon, FilterSelect, FilterWrapped } from "@components";

import st from "./filter.module.css";

type Props = {
  activeFilters: IFilterItem[];
  filtersData: IFilterData[];
  isDisabled?: boolean;
  setFiltersData: React.Dispatch<React.SetStateAction<IFilterData[]>>;
};

export const Filter = ({
  activeFilters,
  filtersData,
  isDisabled,
  setFiltersData,
}: Props) => {
  const handleFiltersDataChange = () => {
    setFiltersData([...filtersData]);
  };

  const handleClearSingle = (item: IFilterItem) => {
    filtersData.forEach(filter => {
      const items: IFilterItem[] = [];

      try {
        filter.items.forEach((filterItem: IFilterItem) => {
          if (filterItem.title === item.title) {
            filterItem.status = false;

            throw true;
          }
        });
      } catch (error) {
        setFiltersData([...filtersData]);
      }
    });
  };

  const handleClearAll = () => {
    const clearedFilter: IFilterData[] = [];

    filtersData.forEach(filter => {
      const items: IFilterItem[] = [];

      filter.items.forEach((item: IFilterItem) => {
        items.push({
          ...item,
          status: false,
        });
      });

      const filterItem = {
        ...filter,
        items: items,
      };

      clearedFilter.push(filterItem);
    });

    setFiltersData(clearedFilter);
  };

  return (
    <section className={st.wrapper}>
      <div className={st["filter-wrapper-mobile"]}>
        {/* <FilterWrapped
          wrapperId="launcher-filter"
          filtersData={filtersData}
          isDisabled={isDisabled}
          activeFilters={activeFilters}
          handleClearAll={handleClearAll}
          handleClearSingle={handleClearSingle}
          handleFiltersDataChange={handleFiltersDataChange}
        /> */}
      </div>

      <div className={st["filter-wrapper-desctop"]}>
        {/* {filtersData.map(filter => (
          <FilterSelect
            key={filter.id}
            filterData={filter}
            isDisabled={isDisabled}
            handleFiltersDataChange={handleFiltersDataChange}
          />
        ))} */}
      </div>

      {activeFilters.length > 0 && !isDisabled && (
        <footer className={st.footer}>
          <ul className={st["footer-list"]}>
            {activeFilters.map(filterItem => (
              <li className={st["filter-item"]} key={filterItem.id}>
                <Button className={st.button} style="secondary" size="small">
                  <Box className="c-flex-items-center">
                    <p
                      className={classnames(
                        st["filter-item-text"],
                        "c-font-14-18 c-font-color",
                      )}
                    >
                      {filterItem.title}
                    </p>

                    <Icon
                      className="c-font-color"
                      name="menu-close"
                      height="16"
                      width="16"
                      onClick={() => handleClearSingle(filterItem)}
                    />
                  </Box>
                </Button>
              </li>
            ))}
          </ul>

          <Button
            className={st["button-clear"]}
            style="ghost"
            size="small"
            onClick={handleClearAll}
          >
            <Box className="c-font-14-18">
              <Trans>Clear all filter</Trans>
            </Box>
          </Button>
        </footer>
      )}
    </section>
  );
};

Filter.defaultProps = {
  isDisabled: false,
} as Partial<Props>;
