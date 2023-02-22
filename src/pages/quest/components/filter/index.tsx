import { FC } from "react";
import classnames from "classnames";

import { ISelect } from "@models";
import {
  FilterSelect,
  SearchInput,
  FilterWrapped,
  ShowMoreSelect,
} from "@components";

import { FilterSelectedItems } from "../filter-selected-items";

import st from "./filter.module.css";

type FilterProps = {
  className?: string;
  isDisabled?: boolean;

  campaingsValues: string[];
  campaingsSelectData: ISelect;
  setCampaingsValues: React.Dispatch<React.SetStateAction<string[]>>;

  rewardsValues: string[];
  rewardsSelectData: ISelect;
  setRewardsValues: React.Dispatch<React.SetStateAction<string[]>>;

  statusesValues: string[];
  statusesSelectData: ISelect;
  setStatusesValues: React.Dispatch<React.SetStateAction<string[]>>;

  handleCLearAllFilters: () => void;

  searchInput?: boolean;
  searchItems: string[];
  inputValue: string;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
  onSearch?: (v?: string | undefined) => void;
};

export const Filter: FC<FilterProps> = ({
  className,
  isDisabled = false,

  campaingsValues,
  campaingsSelectData,
  setCampaingsValues,

  rewardsValues,
  rewardsSelectData,
  setRewardsValues,

  statusesValues,
  statusesSelectData,
  setStatusesValues,

  handleCLearAllFilters,

  searchInput = false,
  searchItems,
  inputValue,
  setInputValue,
  onSearch,
}) => {
  return (
    <section className={classnames(st.wrapper, className)}>
      <div className={st["filter-wrapper-mobile"]}>
        <FilterWrapped
          wrapperId="quest-filter"
          isDisabled={isDisabled}
          activeFiltersNumber={
            campaingsValues.length +
            rewardsValues.length +
            statusesValues.length
          }
        >
          <>
            {(campaingsValues.length > 0 ||
              rewardsValues.length > 0 ||
              statusesValues.length > 0) &&
              !isDisabled && (
                <FilterSelectedItems
                  campaingsValues={campaingsValues}
                  rewardsValues={rewardsValues}
                  statusesValues={statusesValues}
                  setCampaingsValues={setCampaingsValues}
                  setRewardsValues={setRewardsValues}
                  setStatusesValues={setStatusesValues}
                  handleCLearAllFilters={handleCLearAllFilters}
                />
              )}

            {campaingsSelectData && (
              <ShowMoreSelect
                selectedValues={campaingsValues}
                selectData={campaingsSelectData}
                handleSelectedValuesChange={setCampaingsValues}
              />
            )}

            {rewardsSelectData && (
              <ShowMoreSelect
                selectedValues={rewardsValues}
                selectData={rewardsSelectData}
                handleSelectedValuesChange={setRewardsValues}
              />
            )}

            {statusesSelectData && (
              <ShowMoreSelect
                selectedValues={statusesValues}
                selectData={statusesSelectData}
                handleSelectedValuesChange={setStatusesValues}
              />
            )}
          </>
        </FilterWrapped>
      </div>

      <div className={st["filter-wrapper-desctop"]}>
        {campaingsSelectData && (
          <FilterSelect
            className={st.selects}
            isDisabled={isDisabled}
            selectedValues={campaingsValues}
            selectData={campaingsSelectData}
            handleSelectedValuesChange={setCampaingsValues}
          />
        )}

        {rewardsSelectData && (
          <FilterSelect
            className={st.selects}
            isDisabled={isDisabled}
            selectedValues={rewardsValues}
            selectData={rewardsSelectData}
            handleSelectedValuesChange={setRewardsValues}
          />
        )}

        {statusesSelectData && (
          <FilterSelect
            className={st.selects}
            isDisabled={isDisabled}
            selectedValues={statusesValues}
            selectData={statusesSelectData}
            handleSelectedValuesChange={setStatusesValues}
          />
        )}

        {searchInput && onSearch && (
          <SearchInput
            items={searchItems}
            inputValue={inputValue}
            setInputValue={setInputValue}
            onSearch={onSearch}
          />
        )}
      </div>

      {(campaingsValues.length > 0 ||
        rewardsValues.length > 0 ||
        statusesValues.length > 0) &&
        !isDisabled && (
          <div className={st.selects}>
            <FilterSelectedItems
              campaingsValues={campaingsValues}
              rewardsValues={rewardsValues}
              statusesValues={statusesValues}
              setCampaingsValues={setCampaingsValues}
              setRewardsValues={setRewardsValues}
              setStatusesValues={setStatusesValues}
              handleCLearAllFilters={handleCLearAllFilters}
            />
          </div>
        )}
    </section>
  );
};
