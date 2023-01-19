import { Link } from "react-router-dom";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { INetwork, EProjectStatus } from "@models";
import { Card } from "../card";

import st from "./project.module.css";

type Props = {
  id: number;
  linkTitle: string | null;
  img: string;
  status: EProjectStatus | null;
  projectName: string;
  saleDate: string;
  raise: string;
  network?: INetwork;
  isNFT?: boolean;
};

export const ProjectCard = ({
  linkTitle,
  img,
  status,
  projectName,
  saleDate,
  network,
  raise,
  isNFT,
}: Props) => {
  return (
    <Link className={st.card} to={`/project/${linkTitle}`}>
      <Card
        imgUrl={img}
        imgAlt="project image"
        status={status}
        network={network}
        title={projectName}
        isNFT={isNFT}
      >
        <Box mt={2}>
          <div className="c-flex-between">
            <p className="c-font-14-19 c-fw-400 c-font-color-2">
              <Trans>Sale Date:</Trans>
            </p>

            <div className={st.decor}></div>

            <p className="c-font-14-19 c-fw-500 c-font-color">
              {saleDate || "TBA"}
            </p>
          </div>

          <Box className="c-flex-between" mt={0.25}>
            <p className="c-font-14-19 c-fw-400 c-font-color-2">
              <Trans>Raise:</Trans>
            </p>

            <div className={st.decor}></div>

            <p className="c-font-14-19 c-fw-500 c-font-color">
              {raise || "TBA"}
            </p>
          </Box>
        </Box>
      </Card>
    </Link>
  );
};
