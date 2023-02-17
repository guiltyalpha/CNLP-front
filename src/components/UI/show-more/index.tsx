import { useRef, useMemo, useState } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Button, Icon } from "@components";

import st from "./show-more.module.css";

type Props = {
  children: any;
  hideBtn?: boolean;
  isOpened?: boolean | null;
  headerClassName?: string;
  setIsOpened?: React.Dispatch<React.SetStateAction<boolean>>;
};

export const ShowMore = ({
  children,
  hideBtn = false,
  isOpened,
  headerClassName,
  setIsOpened,
}: Props) => {
  const wrapper = useRef<HTMLDivElement>(null);
  const [isOpenedLocal, setIsOpenedLocal] = useState<boolean>(false);

  const handleToogle = () => {
    if (isOpened !== undefined && setIsOpened !== undefined) {
      setIsOpened(!isOpened);

      return;
    }

    setIsOpenedLocal(!isOpenedLocal);
  };

  const opened = useMemo(() => {
    if (isOpened !== undefined) {
      return isOpened;
    }

    return isOpenedLocal;
  }, [isOpened, isOpenedLocal]);

  return (
    <section>
      <Box
        mb={{ xs: opened ? 1.2 : 0 }}
        className={st.content}
        ref={wrapper}
        style={{
          height: opened ? `${wrapper.current?.scrollHeight}px` : "0px",
        }}
      >
        {children}
      </Box>

      {!hideBtn && (
        <header className={classnames(st.header, headerClassName)}>
          <Button className={st.button} style="link" onClick={handleToogle}>
            <>
              {opened ? (
                <span>
                  <Trans>Hide</Trans>
                </span>
              ) : (
                <span>
                  <Trans>Show more</Trans>
                </span>
              )}

              <Icon
                style={{ transform: opened ? "rotate(180deg)" : undefined }}
                name="menu-select"
                size="16"
              />
            </>
          </Button>
        </header>
      )}
    </section>
  );
};
