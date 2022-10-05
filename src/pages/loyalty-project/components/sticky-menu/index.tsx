import { useEffect, useMemo, useRef } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";

import {
  HelperService,
} from "@services";
import { ILoyaltyProject, ILoyaltyTask, ILoyaltyTaskPoints } from "@models";

import st from "./sticky-menu.module.css";

type Props = {
  projectData: ILoyaltyProject
  localTasksData: ILoyaltyTask[]
  localPoints: ILoyaltyTaskPoints
  projectExpiredStatus: any
  projectSoonStatus: boolean
}

export const StickyMenu = ({
  projectData,
  localTasksData,
  localPoints,
  projectExpiredStatus,
  projectSoonStatus,
}: Props) => {
  const componentMounted = useRef(true);

  const balanceFontSizeClass = useMemo(() => {
    if(!projectData) {
      return null;
    }

    return `${ projectData.points.total }`.length < 13 ? "c-font-32-42" : "c-font-16-22";
  }, [projectData]);

  const availiablePoints = useMemo(() => {
    if(projectExpiredStatus.status || projectSoonStatus) {
      return 0;
    }

    let points = 0;

    localTasksData.forEach((task: ILoyaltyTask) => {
      if(task.status === "active") {
        points += task.points;
      }
    });

    return points;
  }, [localTasksData]);

  const progress = useMemo(() => {
    if(localPoints.earned === 0) {
      return 0;
    }

    const progress = +(localPoints.earned * 100 / localPoints.total).toFixed(0);

    if(progress >= 100) {
      return 100;
    }

    return progress;
  }, [localPoints]);

  useEffect(() => {
    return () => {
      componentMounted.current = false;
    };
  }, []);

  return (
    <>
      { projectData && (
        <div className={ st.wrapper }>
          <div className={ st.content }>
            <p className="c-font-14-19 c-font-color-2 c-text-center">Project points</p>
            <p className={ classnames(st.goal, balanceFontSizeClass, "c-fw-500") }>{ projectData.points.total }</p>

            <Box
              className={ st.info }
              mt={ 2 }
            >
              <Box
                className={ st["info-item"] }
                mb={ .5 }
              >
                <p className="c-font-14-19 c-font-color-2">Earned:</p>

                <div className={ st["info-decor"] } />

                <p className="c-font-14-19 c-font-color c-nowrap c-text-right">{ HelperService.addNumberSeparator(localPoints.earned) } points</p>
              </Box>

              <Box className={ st["info-item"] } mt={ 1.5 }>
                <p className="c-font-14-20">
                  <span className="c-font-color-3">
                    { progress }%
                  </span>
                </p>

                <p className="c-font-14-20 c-font-color-3">Available { HelperService.addNumberSeparator(availiablePoints) } points</p>
              </Box>

              <Box
                className={ st["progress-bar"] }
                mt={ 0.5 }
              >
                <div className={ st.progress } style={ { width: `${ progress }%` } }/>
              </Box>
            </Box>
          </div>
        </div>
      ) }
    </>
  );
};
