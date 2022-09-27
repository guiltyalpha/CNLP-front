import { useState } from "react";
import { Box } from "@mui/material";

import { Button, Icon } from "@components";

import st from "./filter.module.css";

export const Filter = () => {
  const [isOpened, setIsOpened] = useState<boolean>(false);

  return (
    <>
      <Button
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

      { isOpened && (
        <section className={ st.wrapper }>

        </section>
      ) };
    </>
  );
};
