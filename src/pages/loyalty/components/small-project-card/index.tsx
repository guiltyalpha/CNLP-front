import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Box } from "@mui/material";
import classnames from "classnames";

import { Image, LabelsGroup, Score, ProgressBar, TimeStatus } from "@components";
import { ILoyaltyProject, ELoyaltyTaskTitle } from "@models";
import { HelperService } from "@services";

import st from "./small-project-card.module.css";

type Props = {
  data: ILoyaltyProject
  ended?: boolean
  changeStatus?: boolean
  setChangeStatus?: React.Dispatch<React.SetStateAction<boolean>>
}

export const SmallProjectCard = ({
  data,
  ended,
  changeStatus,
  setChangeStatus,
}: Props) => {
  const availiblePoints = useMemo(() => {
    return data.points.total - data.points.earned;
  }, [data]);

  const labels = useMemo(() => {
    return data.taskTypes.map((type) => (ELoyaltyTaskTitle as any)[type]).filter((value, index, self) => self.indexOf(value) === index);
  }, [data]);

  return (
    <Link
      to={ `/loyalty/${data.linkTitle}` }
      className={ classnames(st.wrapper, { [st.ended]: ended }) }
    >
      <div className={ st.image }>
        <Image src={ data.previewImage } alt={ data.projectName } size="35"/>
      </div>

      <div className={ st.content }>
        <Box className={ st.head } mb={ .5 }>
          { data.tasks && (
            <Box mb={ .5 }>
              <Score label="Task" score={ data.tasks.done } goal={ data.tasks.total }/>
            </Box>
          ) }

          <TimeStatus
            dateStart={ data.startAt }
            dateEnd={ data.endAt }
            done={ data.tasks.done === data.tasks.total && data.tasks.done > 0 }
            onComplete={ () => {
              if(setChangeStatus) {
                setChangeStatus(!changeStatus);
              }
            } }
          />
        </Box>

        { data.projectName && (
          <Box
            component="p"
            className={ classnames(st.title, "c-font-20-28 c-font-color c-fw-500") }
            mb={ 1.5 }
          >{ data.projectName }</Box>
        ) }

        { data.points && (
          <Box mb={ 2 }>
            <ProgressBar score={ data.points.earned } goal={ data.points.total } height={ 2 }/>
          </Box>
        ) }

        { data.taskTypes.length > 0 && (
          <Box mb={ 2 }>
            <LabelsGroup labels={ labels } type="slice"/>
          </Box>
        ) }

        <Box
          className={ st["info-item"] }
        >
          <p className="c-font-14-18 c-font-color-2">Points Available:</p>

          <div className={ st["info-decor"] } />

          <p className="c-font-20-23 c-font-color c-fw-500 c-nowrap c-text-right">{ HelperService.addNumberSeparator(data.points.available) }</p>
        </Box>
      </div>
    </Link>
  );
};

SmallProjectCard.defaultProps = {
  ended: false
};
