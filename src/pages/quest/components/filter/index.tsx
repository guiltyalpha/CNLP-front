import { FC } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { IFilterData, IFilterItem } from "@models";
import {
  Button,
  Icon,
  FilterSelect,
  FilterWrapped,
  SearchInput,
} from "@components";

import st from "./filter.module.css";

type FilterProps = {
  className?: string;
  activeFilters: IFilterItem[];
  filtersData: IFilterData[];
  isDisabled?: boolean;
  searchInput?: boolean;
  setFiltersData: React.Dispatch<React.SetStateAction<IFilterData[]>>;
  onSearch?: (e: any) => void;
};

export const Filter: FC<FilterProps> = ({
  className,
  activeFilters,
  filtersData,
  isDisabled = false,
  searchInput = false,
  setFiltersData,
  onSearch,
}) => {
  const handleFiltersDataChange = (filterItem: IFilterData) => {
    const itemIndex = filtersData.findIndex(
      filter => filter.id === filterItem.id,
    );

    filtersData.splice(itemIndex, 1, filterItem);

    setFiltersData([...filtersData]);
  };

  const handleSingleClear = (item: IFilterItem) => {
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

  const handleClear = () => {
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
    <section className={classnames(st.wrapper, className)}>
      <div className={st["filter-wrapper-mobile"]}>
        <FilterWrapped
          filtersData={filtersData}
          isDisabled={isDisabled}
          wrapperId="launcher-filter"
          handleFiltersDataChange={handleFiltersDataChange}
        />
      </div>

      <div className={st["filter-wrapper-desctop"]}>
        {filtersData.map(filter => (
          <FilterSelect
            key={filter.id}
            filterData={filter}
            isDisabled={isDisabled}
            handleFiltersDataChange={handleFiltersDataChange}
          />
        ))}

        {searchInput && onSearch && (
          <SearchInput items={[]} onSearch={onSearch} />
        )}
      </div>

      {activeFilters.length > 0 && !isDisabled && (
        <footer className={st.footer}>
          <ul className={st["footer-list"]}>
            {activeFilters.map(filterItem => (
              <li className={st["filter-item"]} key={filterItem.id}>
                <Button className={st.button} style="secondary" size="medium">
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
                      onClick={() => handleSingleClear(filterItem)}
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
            onClick={handleClear}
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
