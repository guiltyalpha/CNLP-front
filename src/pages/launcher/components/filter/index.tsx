import { FC } from "react";

import { ISelect } from "@models";
import { FilterSelect, FilterWrapped, ShowMoreSelect } from "@components";

import { FilterSelectedItems } from "../filter-selected-items";

import st from "./filter.module.css";

interface FilterProps {
  isDisabled?: boolean;
  categoryValues: string[];
  categorySelectData: ISelect;
  setCategoryValues: React.Dispatch<React.SetStateAction<string[]>>;

  networksValues: string[];
  networksSelectData: ISelect;
  setNetworksValues: React.Dispatch<React.SetStateAction<string[]>>;

  statusValues: string[];
  statusSelectData: ISelect;
  setStatusValues: React.Dispatch<React.SetStateAction<string[]>>;

  handleCLearAllFilters: () => void;
}

export const Filter: FC<FilterProps> = ({
  isDisabled = false,

  categoryValues,
  categorySelectData,
  setCategoryValues,

  networksValues,
  networksSelectData,
  setNetworksValues,

  statusValues,
  statusSelectData,
  setStatusValues,

  handleCLearAllFilters,
}) => {
  return (
    <section className={st.wrapper}>
      <div className={st["filter-wrapper-mobile"]}>
        <FilterWrapped
          wrapperId="quest-filter"
          isDisabled={isDisabled}
          activeFiltersNumber={
            categoryValues.length + networksValues.length + statusValues.length
          }
        >
          <>
            {(categoryValues.length > 0 ||
              networksValues.length > 0 ||
              statusValues.length > 0) &&
              !isDisabled && (
                <FilterSelectedItems
                  categoryValues={categoryValues}
                  networksValues={networksValues}
                  statusValues={statusValues}
                  setCategoryValues={setCategoryValues}
                  setNetworksValues={setNetworksValues}
                  setStatusValues={setStatusValues}
                  handleCLearAllFilters={handleCLearAllFilters}
                />
              )}

            {categorySelectData && (
              <ShowMoreSelect
                selectedValues={categoryValues}
                selectData={categorySelectData}
                handleSelectedValuesChange={setCategoryValues}
              />
            )}

            {networksSelectData && (
              <ShowMoreSelect
                selectedValues={networksValues}
                selectData={networksSelectData}
                handleSelectedValuesChange={setNetworksValues}
              />
            )}

            {statusSelectData && (
              <ShowMoreSelect
                selectedValues={statusValues}
                selectData={statusSelectData}
                handleSelectedValuesChange={setStatusValues}
              />
            )}
          </>
        </FilterWrapped>
      </div>

      <div className={st["filter-wrapper-desctop"]}>
        {categorySelectData && (
          <FilterSelect
            className={st.selects}
            isDisabled={isDisabled}
            selectedValues={categoryValues}
            selectData={categorySelectData}
            handleSelectedValuesChange={setCategoryValues}
          />
        )}

        {networksSelectData && (
          <FilterSelect
            className={st.selects}
            isDisabled={isDisabled}
            selectedValues={networksValues}
            selectData={networksSelectData}
            handleSelectedValuesChange={setNetworksValues}
          />
        )}

        {statusSelectData && (
          <FilterSelect
            className={st.selects}
            isDisabled={isDisabled}
            selectedValues={statusValues}
            selectData={statusSelectData}
            handleSelectedValuesChange={setStatusValues}
          />
        )}
      </div>

      {(categoryValues.length > 0 ||
        networksValues.length > 0 ||
        statusValues.length > 0) &&
        !isDisabled && (
          <div className={st.selects}>
            <FilterSelectedItems
              categoryValues={categoryValues}
              networksValues={networksValues}
              statusValues={statusValues}
              setCategoryValues={setCategoryValues}
              setNetworksValues={setNetworksValues}
              setStatusValues={setStatusValues}
              handleCLearAllFilters={handleCLearAllFilters}
            />
          </div>
        )}
    </section>
  );
};
