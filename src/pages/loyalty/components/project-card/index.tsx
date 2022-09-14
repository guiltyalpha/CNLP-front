import { Link } from "react-router-dom";
import { Box } from "@mui/material";
import classnames from "classnames";

import { Image, LabelsGroup, Score, TimeStatus } from "@components";
import { ILoyaltyProject } from "@models";

import st from "./project-card.module.css";

type Props = {
  data: ILoyaltyProject
}

export const ProjectCard = ({
  data,
}: Props) => {
  return (
    <Link
      to={ `/loyalty/${data.linkTitle}` }
      className={ st.wrapper }
    >
      <div className={ st.image }>
        <Image src={ data.previewImage } alt={ data.projectName } size="55"/>
      </div>

      <div className={ st.content }>
        <Box className={ st.head } mb={ .5 }>
          {/* { data.goal && (
            <Score label="Tasks" goal={ data.goal }/>
          ) } */}

          {/* <TimeStatus dateStart={ 1662111346000 } dateEnd={ 1662370546000 } /> */}
        </Box>

        {/* { data.title && (
          <Box
            component="p"
            className={ classnames(st.title, "c-font-20-28 c-font-color c-fw-500") }
            mb={ 1.5 }
          >{ data.title }</Box>
        ) } */}

        {/* { data.labels && (
          <Box mb={ 2 }>
            <LabelsGroup labels={ data.labels } />
          </Box>
        ) } */}

        <Box
          className={ st["info-item"] }
        >
          <p className="c-font-14-18 c-font-color-2">Points Available:</p>

          <div className={ st["info-decor"] } />

          {/* <p className="c-font-28-34 c-font-color c-fw-500 c-nowrap c-text-right">{ data.points ? data.points : 0 }</p> */}
        </Box>
      </div>
    </Link>
  );
};
