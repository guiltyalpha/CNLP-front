import classnames from "classnames";
import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { Icon } from "@components";
import { IEcosystemItem } from "@models";

import st from "./item.module.css";
import { Trans } from "@lingui/macro";

type Props = {
  data: IEcosystemItem;
  classname: string;
};

export const Item = ({ data, classname }: Props) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (data.type === "self") {
      navigate(`${data.path}`);

      return;
    }

    window.open(`${data.path}`);
  };

  return (
    <section
      className={classnames(
        st["ecosystem-item"],
        { [st["active-link"]]: data.status === "active" },
        classname,
      )}
      onClick={() => {
        if (data.status === "active") {
          handleClick();
        }
      }}
    >
      <div className={st.content}>
        <Box className="c-font-28-30 c-fw-500" mb={0.5}>
          {data.title}
        </Box>

        <Box className="c-font-16-22 c-fw-500" mb={7}>
          {data.description}
        </Box>
      </div>

      {data.icon && (
        <div className={st.decor}>
          <Icon name={data.icon} size="200" />
        </div>
      )}

      {data.status === "active" && (
        <button className={st.button} onClick={handleClick}>
          <Icon
            name="arrow-straight"
            size="32"
            style={{ transform: "rotate(90deg)" }}
          />
        </button>
      )}

      {data.status === "soon" && (
        <p
          className={classnames(
            st.soon,
            "c-font-14-20 c-fw-400 c-letter-spacing-3",
          )}
        >
          <Trans>COMING</Trans> {data.statusText}
        </p>
      )}
    </section>
  );
};
