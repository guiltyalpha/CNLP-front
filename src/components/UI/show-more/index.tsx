import { Box } from "@mui/material";
import { useRef, useState } from "react";
import { Trans } from "@lingui/macro";

import { Button, Icon } from "@components";

import st from "./show-more.module.css";

type Props = {
  children: any;
};

export const ShowMore = ({ children }: Props) => {
  const wrapper = useRef<HTMLDivElement>(null);
  const [isOpened, setIsOpened] = useState<boolean>(false);

  return (
    <section>
      <Box
        mb={{ xs: isOpened ? 1.2 : 0 }}
        className={st.content}
        ref={wrapper}
        style={{
          height: isOpened ? `${wrapper.current?.scrollHeight}px` : "0px",
        }}
      >
        {children}
      </Box>

      <header className={st.header}>
        <Button
          className={st.button}
          style="link"
          onClick={() => setIsOpened(!isOpened)}
        >
          <>
            {isOpened ? (
              <span>
                <Trans>Hide</Trans>
              </span>
            ) : (
              <span>
                <Trans>Show more</Trans>
              </span>
            )}

            <Icon
              style={{ transform: isOpened ? "rotate(180deg)" : undefined }}
              name="menu-select"
              size="16"
            />
          </>
        </Button>
      </header>
    </section>
  );
};
