import classnames from "classnames";
import { Box } from "@mui/material";

import { Button, Icon } from "@components";
import { IFilterData, IFilterItem } from "@models";

import st from "./filter-group.module.css";

type Props = {
  filterData: IFilterData
  handleFiltersDataChange: any
}

export const FilterGroup = ({
  filterData,
  handleFiltersDataChange,
}: Props) => {
  const handleSelectFilter = (item: any) => {
    try {
      filterData.items.forEach((filterItem: IFilterItem) => {
        if(filterItem.title === item.title) {
          filterItem.status = !item.status;

          throw(true);
        }
      });
    } catch (error) {
      handleFiltersDataChange(filterData);
    }
  };

  return (
    <div className={ st.content }>
      <p className={ classnames("c-font-16-22 c-font-color c-fw-500") }>{ filterData.title }:</p>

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
                  component="p"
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
  );
};
