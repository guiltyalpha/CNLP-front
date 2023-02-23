import { FC } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";

import { SkeletonLoader } from "@components";

import st from "./project-card-skeleton.module.css";

interface ProjectCardSkeletonProps {
  className?: string;
}

export const ProjectCardSkeleton: FC<ProjectCardSkeletonProps> = ({
  className,
}) => {
  return (
    <section className={classnames(st.wrapper, className)}>
      <div className={st.content}>
        <Box mb={2}>
          <Box className={st.head} mb={1.5}>
            <SkeletonLoader width="30%" height="15px" />

            <SkeletonLoader width="45%" height="15px" />
          </Box>

          <Box className={st.profile}>
            <SkeletonLoader height="44px" width="44px" borderRadius={44} />

            <Box className={st["profile-texts"]}>
              <Box mb={0.5}>
                <SkeletonLoader height="18px" width="100%" />
              </Box>

              <SkeletonLoader height="20px" width="100%" />
            </Box>
          </Box>
        </Box>

        <Box mt="auto">
          <Box mb={1}>
            <SkeletonLoader width="100%" height="20px" />
          </Box>

          <Box className={st.items}>
            <SkeletonLoader height="68px" borderRadius={4} />
            <SkeletonLoader height="68px" borderRadius={4} />
            <SkeletonLoader height="68px" borderRadius={4} />
          </Box>
        </Box>
      </div>
    </section>
  );
};
