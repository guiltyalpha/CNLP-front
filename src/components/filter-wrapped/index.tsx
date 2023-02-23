import { FC, useState, useMemo, ReactNode } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Scroll, Button, Icon, Portal } from "@components";

import st from "./filter-wrapped.module.css";

type FilterWrappedProps = {
  isDisabled?: boolean;
  children: ReactNode;
  wrapperId: string;
  activeFiltersNumber: number;
};

export const FilterWrapped: FC<FilterWrappedProps> = ({
  isDisabled = false,
  children,
  wrapperId,
  activeFiltersNumber,
}) => {
  const [isOpened, setIsOpened] = useState<boolean>(false);

  const showList = useMemo(() => {
    if (isDisabled) {
      return false;
    }

    return isOpened;
  }, [isOpened, isDisabled]);

  return (
    <section className={st.wrapper}>
      <Button
        className={st["filter-button"]}
        style="secondary"
        size="small"
        disabled={isDisabled}
        onClick={() => setIsOpened(!isOpened)}
      >
        <>
          {activeFiltersNumber > 0 && (
            <p
              className={classnames(
                st["active-filters"],
                "c-font-12-16 c-font-color-11",
              )}
            >
              {activeFiltersNumber}
            </p>
          )}

          <Box className="c-flex-items-center">
            <Icon name="filter" size="24" />
          </Box>
        </>
      </Button>

      {showList && (
        <Portal wrapperId={wrapperId}>
          <section className={st["menu-wrapper"]}>
            <header className={classnames(st.header, "c-font-color")}>
              <p className="c-font-20-24 c-fw-500">
                <Trans>Filtres</Trans>
              </p>

              <button
                className={st.close}
                type="button"
                onClick={() => setIsOpened(!isOpened)}
              >
                <Icon
                  className="c-font-color"
                  name="menu-close"
                  height="20"
                  width="20"
                />
              </button>
            </header>

            <section className={st["content-wrapper"]}>
              <Scroll>
                <div className={st.content}>{children}</div>
              </Scroll>
            </section>

            <footer className={st.footer}>
              <Button
                className={st["footer-button"]}
                style="primary"
                size="small"
                onClick={() => setIsOpened(false)}
              >
                <Trans>Show Results</Trans>
              </Button>
            </footer>
          </section>
        </Portal>
      )}
    </section>
  );
};
