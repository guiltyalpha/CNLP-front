import { useMemo, useState } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";

import { IAboutDataItem } from "@models";

import { Icon } from "@components";

import st from "./picker.module.css";

type Props = {
  data: IAboutDataItem[]
}

export const Picker = ({
  data,
}: Props) => {
  const [currentItemId, setCurrentItemId] = useState<number>(1);

  const activeItem = useMemo(() => {
    const activeItem = data.find((item: IAboutDataItem) => item.id === currentItemId);

    return activeItem;
  }, [currentItemId]);

  return (
    <section className={ classnames( st.wrapper, "c-user-select-none") }>
      <div className={ st.items }>
        { data.map((item: IAboutDataItem) => (
          <div
            className={ classnames({ [st.active]: currentItemId === item.id }, st.item) }
            key={ item.id }
            onClick={ () => setCurrentItemId(item.id) }
          >
            <Icon
              className={ st.icon }
              name={ item.icon }
              size="24"
            />

            <div>
              <Box
                component="p"
                className="c-font-20-38 c-fw-500 c-font-color"
                mb={ .25 }
              >
                { item.title }
              </Box>

              { item.description && currentItemId === item.id && (
                <p className="c-font-16-22 c-font-color-6">{ item.description }</p>
              ) }
            </div>
          </div>
        )) }
      </div>

      <div className={ st.image }>
        <img
          className="lazyload"
          src={ activeItem?.image }
          alt={ activeItem?.title }
        />
      </div>
    </section>
  );
};
