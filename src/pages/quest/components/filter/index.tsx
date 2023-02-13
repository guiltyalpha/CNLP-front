import { FC } from "react";
import classnames from "classnames";

import { IFilterData, IFilterItem } from "@models";
import {
  FilterSelect,
  FilterWrapped,
  SearchInput,
  FilterSelectedItems,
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
    <section className={classnames(st.wrapper, className)}>
      <div className={st["filter-wrapper-mobile"]}>
        <FilterWrapped
          wrapperId="quest-filter"
          filtersData={filtersData}
          isDisabled={isDisabled}
          activeFilters={activeFilters}
          handleClearAll={handleClearAll}
          handleClearSingle={handleClearSingle}
          handleFiltersDataChange={handleFiltersDataChange}
        />
      </div>

      <div className={st["filter-wrapper-desctop"]}>
        {filtersData.map(filter => (
          <FilterSelect
            className={st.selects}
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
        <div className={st.selects}>
          <FilterSelectedItems
            items={activeFilters}
            handleClearAll={handleClearAll}
            handleClearSingle={handleClearSingle}
          />
        </div>
      )}
    </section>
  );
};
