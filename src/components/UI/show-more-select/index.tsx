import { FC, useState } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";

import { IFilterItem } from "@models";
import { Icon } from "@components";

import st from "./show-more-select.module.css";

type ShowMoreSelectProps = {
  className?: string;
  title: string;
  items: IFilterItem[];
  handleSelect: (item: IFilterItem) => void;
};

export const ShowMoreSelect: FC<ShowMoreSelectProps> = ({
  className,
  title,
  items,
  handleSelect,
}) => {
  const [isOpened, setIsOpened] = useState<boolean>(false);

  return (
    <section className={className}>
      <button
        className={classnames(
          st["menu-btn"],
          { [st.opened]: isOpened },
          "c-font-color c-fw-500",
        )}
        onClick={() => setIsOpened(!isOpened)}
      >
        <Box component="p" className={classnames("c-font-20-24")} mr={2}>
          {title}
        </Box>

        <Box ml="auto" className={st["menu-btn-icon"]}>
          <Icon
            style={{ transform: isOpened ? "rotate(180deg)" : undefined }}
            name="menu-select"
            size="24"
          />
        </Box>
      </button>

      <Box className={classnames(st.content, { [st.show]: isOpened })}>
        {items.length > 0 &&
          items.map((item: IFilterItem) => (
            <button
              className={classnames(st.button, { [st.active]: item.status })}
              key={item.id}
              onClick={() => handleSelect(item)}
            >
              <Box className="c-font-16-24 c-fw-400" component="p" mr={2}>
                {item.title}
              </Box>

              {item.status && (
                <Box className={st.icon} ml="auto">
                  <Icon name="check-mark" size="18" />
                </Box>
              )}
            </button>
          ))}
      </Box>
    </section>
  );
};
