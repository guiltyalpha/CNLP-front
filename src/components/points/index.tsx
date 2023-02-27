import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Icon } from "@components";
import { IAboutPointItem } from "@models";

import st from "./points.module.css";

type Props = {
  data: IAboutPointItem[];
};

export const Points = ({ data }: Props) => {
  return (
    <section className={st.wrapper}>
      {data.map((item: IAboutPointItem) => (
        <div className={st.points} key={item.id}>
          <div className={st.image}>
            <Icon name={item.icon} size="60" />
          </div>

          <div className={st.content}>
            <p
              className={classnames(
                st.title,
                "c-font-20-24 c-fw-500 c-font-color",
              )}
            >
              {item.title}

              {item.soon && (
                <Box
                  component="span"
                  className="c-button-disabled-soon c-font-12-15"
                  ml={1}
                >
                  <Trans>SOON</Trans>
                </Box>
              )}
            </p>

            <p
              className={classnames(
                st.description,
                "c-font-14-20 c-fw-400 c-font-color-6",
              )}
            >
              {item.description}
            </p>

            {item.list && (
              <ul className={st.list}>
                {item.list.map((item: string, ii: number) => (
                  <li className="c-font-14-20 c-fw-400 c-font-color-6" key={ii}>
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </section>
  );
};
