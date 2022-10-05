import { useState } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";

import { IFilterItem } from "@models";
import { Button, Icon, Portal } from "@components";

import st from "./filter.module.css";

type Props = {
  activeFilters: IFilterItem[]
  filterTypes: IFilterItem[]
  setFilterTypes: React.Dispatch<React.SetStateAction<IFilterItem[]>>
}

export const Filter = ({
  activeFilters,
  filterTypes,
  setFilterTypes,
}: Props) => {
  const [isOpened, setIsOpened] = useState<boolean>(false);

  const handleSelectFilter = (item: IFilterItem) => {
    const itemIndex = filterTypes.findIndex(filterItem => filterItem.id === item.id);

    if(itemIndex !== -1) {
      filterTypes[itemIndex].status = !item.status;
      setFilterTypes([...filterTypes]);
    }
  };

  const handleSingleClear = (item: IFilterItem) => {
    const itemIndex = filterTypes.findIndex(filterItem => filterItem.id === item.id);

    if(itemIndex !== -1) {
      filterTypes[itemIndex].status = false;
      setFilterTypes([...filterTypes]);
    }
  };

  const handleClear = () => {
    const clearedFilter = filterTypes.map(filterItem => {
      return {
        ...filterItem,
        status: false
      };
    });

    setFilterTypes(clearedFilter);
  };

  return (
    <section className={ st.wrapper }>
      <Button
        className={ st["select-button"] }
        style="outlined"
        size="small"
        onClick={ () => setIsOpened(!isOpened) }
      >
        <Box className="c-flex-items-center">
          <Box
            className="c-font-16-20"
            mr={ 2 }
          >Task type</Box>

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

      <Button
        className={ st["filter-button"] }
        style="secondary"
        size="small"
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

      <Portal wrapperId="filter-wrapp">
        <>
          { isOpened && (
            <section className={ st["menu-wrapper-mobile"] }>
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

              <div className={ st.content }>
                <p className={ classnames(st.title, "c-font-16-22 c-font-color c-fw-500") }>Task type:</p>

                <ul className={ st.items }>
                  { filterTypes.length > 0 && filterTypes.map(( item ) => (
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
          ) }
        </>
      </Portal>

      { isOpened && (
        <section className={ st["menu-wrapper-desctop"] }>
          <div
            className={ st.closer }
            onClick={ () => setIsOpened(!isOpened) }
          ></div>

          <div className={ st.content }>
            <ul className={ st.items }>
              { filterTypes.length > 0 && filterTypes.map(( item ) => (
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

      { activeFilters.length > 0 && (
        <footer className={ st.footer }>
          <ul className={ st["footer-list"] }>
            { activeFilters.map(filterItem => (
              <li
                className={ st["filter-item"]}
                key={ filterItem.id }
              >
                <Button
                  className={ st.button }
                  style="secondary"
                  size="small"
                >
                  <Box className="c-flex-items-center">
                    <p className={ classnames(st["filter-item-text"], "c-font-14-18 c-font-color") }>{ filterItem.title }</p>

                    <Icon
                      className="c-font-color"
                      name="menu-close"
                      height="16"
                      width="16"
                      onClick={ () => handleSingleClear(filterItem) }
                    />
                  </Box>
                </Button>
              </li>
            ) ) }
          </ul>

          <Button
            className={ st["button-clear"] }
            style="ghost"
            size="small"
            onClick={ handleClear }
          >
            <Box className="c-font-14-18">Clear all filter</Box>
          </Button>
        </footer>
      ) }
    </section>
  );
};
