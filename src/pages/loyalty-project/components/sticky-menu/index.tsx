import { useEffect, useMemo, useRef } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";

import {
  HelperService,
} from "@services";
import { ILoyaltyProject } from "@models";

import st from "./sticky-menu.module.css";
import { isDesktop } from "react-device-detect";

type Props = {
  projectData: ILoyaltyProject
}

export const StickyMenu = ({
  projectData,
}: Props) => {
  const componentMounted = useRef(true);

  const balanceFontSizeClass = useMemo(() => {
    if(!projectData) {
      return null;
    }

    return `${ projectData.points.total }`.length < 13 ? "c-font-32-42" : "c-font-16-22";
  }, [projectData]);

  const progress = useMemo(() => {
    if(!projectData) {
      return null;
    }

    if(projectData.points.earned === 0) {
      return 0;
    }

    const progress = +(projectData.points.earned * 100 / projectData.points.total).toFixed(2);

    if(progress >= 100) {
      return 100;
    }

    return progress;
  }, [projectData]);

  useEffect(() => {
    return () => {
      componentMounted.current = false;
    };
  }, []);

  return (
    <>
      { projectData && (
        <div className={ classnames({ [st.sticky]: isDesktop }, st.wrapper) }>
          <div className={ classnames({ [st.sticky]: isDesktop }, st.content ) }>
            <p className="c-font-14-19 c-font-color-2 c-text-center">Project points</p>
            <p className={ classnames(st.goal, balanceFontSizeClass, "c-fw-500") }>{ projectData.points.earned }</p>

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

                <p className="c-font-14-19 c-font-color c-nowrap c-text-right">{ HelperService.addNumberSeparator(projectData.points.earned) } points</p>
              </Box>

              <Box className={ st["info-item"] } mt={ 1.5 }>
                <p className="c-font-14-20">
                  <span className="c-font-color-3">
                    { progress }%
                  </span>
                </p>

                <p className="c-font-14-20 c-font-color-3">Available { HelperService.addNumberSeparator(projectData.points.total - projectData.points.earned) } points</p>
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
