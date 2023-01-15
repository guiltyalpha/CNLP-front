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
      <header className={st.header}>
        <Button
          className={st.button}
          style="link"
          onClick={() => setIsOpened(!isOpened)}
        >
          <>
            {isOpened ? <span>Hide</span> : <span>Show more</span>}

            <Icon
              style={{ transform: isOpened ? "rotate(180deg)" : undefined }}
              name="menu-select"
              size="16"
            />
          </>
        </Button>
      </header>

      <div
        className={st.content}
        ref={wrapper}
        style={{
          height: isOpened ? `${wrapper.current?.scrollHeight}px` : "0px",
        }}
      >
        {children}
      </div>
    </section>
  );
};
