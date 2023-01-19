import { useEffect, useMemo, useRef } from "react";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { HelperService } from "@services";
import { ILoyaltyProject, ILoyaltyTaskPoints } from "@models";

import st from "./sticky-menu.module.css";

type Props = {
  projectData: ILoyaltyProject;
  localPoints: ILoyaltyTaskPoints;
};

export const StickyMenu = ({ projectData, localPoints }: Props) => {
  const componentMounted = useRef(true);

  const balanceFontSizeClass = useMemo(() => {
    if (!projectData) {
      return null;
    }

    return `${projectData.points.total}`.length < 13
      ? "c-font-32-42"
      : "c-font-16-22";
  }, [projectData]);

  useEffect(() => {
    return () => {
      componentMounted.current = false;
    };
  }, []);

  return (
    <>
      {projectData && (
        <div className={st.wrapper}>
          <div className={st.content}>
            <p className="c-font-14-19 c-font-color-2 c-text-center">
              <Trans>Earned points:</Trans>
            </p>
            <p
              className={classnames(st.goal, balanceFontSizeClass, "c-fw-500")}
            >
              {HelperService.addNumberSeparator(localPoints.earned)}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
