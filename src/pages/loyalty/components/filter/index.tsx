import { useState } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";

import { Button, Icon } from "@components";

import st from "./filter.module.css";

export const Filter = () => {
  const [isOpened, setIsOpened] = useState<boolean>(false);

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

      { isOpened && (
        <section className={ st["menu-wrapper"] }>
          <header className={ classnames(st.header, "c-font-color") }>
            <p className="c-font-20-24 c-fw-500">Filter</p>

            <button
              className={ st.close }
              type="button"
              onClick={ () => setIsOpened(!isOpened) }
            >
              <Icon
                name="menu-close"
                height="20"
                width="20"
              />
            </button>
          </header>

          <ul className={ st.items }>
            <li>1</li>
            <li>2</li>
            <li>3</li>
          </ul>
        </section>
      ) }
    </section>
  );
};
