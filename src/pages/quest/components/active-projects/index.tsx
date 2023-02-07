import { useMemo } from "react";
import { Box } from "@mui/material";
import classNames from "classnames";
import { Trans } from "@lingui/macro";

import { ILoyaltyProject, IFilterItem, IFilterData } from "@models";

import { Filter } from "../filter";

import { BigProjectCard } from "../big-project-card";
import { ProjectCard } from "../project-card";

import st from "./active-projects.module.css";
import {Button} from "@components";
import {SearchInput} from "@components/search-input";

type Props = {
  projects: ILoyaltyProject[];
  changeStatus: boolean;
  activeFilters: IFilterItem[];
  filtersData: IFilterData[];
  filteredProjects: ILoyaltyProject[];
  participatedProjects: ILoyaltyProject[];
  setFiltersData: React.Dispatch<React.SetStateAction<IFilterData[]>>;
  setChangeStatus: React.Dispatch<React.SetStateAction<boolean>>;
  hasMore: boolean
  onPageChange: () => void
};

export const ActiveProjects = ({
  projects,
  changeStatus,
  activeFilters,
  filtersData,
  filteredProjects,
  participatedProjects,
  setFiltersData,
  setChangeStatus,
  onPageChange,
  hasMore
}: Props) => {
  const mainProject = useMemo(() => {
    if (filteredProjects.length > 0) {
      return filteredProjects[0];
    }

    return null;
  }, [filteredProjects]);

  const otherProjects: ILoyaltyProject[] = useMemo(() => {
    if (filteredProjects.length > 1) {
      const arr = [...filteredProjects];
      arr.shift();

      return arr;
    }

    return [];
  }, [filteredProjects]);

  const message: string = useMemo(() => {
    if (projects.length === 0 && participatedProjects.length > 0) {
      return "Congratulations! It seems like you have already participated in all our active projects! Stay tuned, new projects will appear here soon!";
    }

    return "There are no active projects";
  }, [participatedProjects, projects]);

  return (
    <section>
      <Box
        component="h3"
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
        mb={2}
      >
        <Trans>Join new AlphaQuest projects</Trans>
      </Box>

      <Box className={'c-flex c-flex-items-center'} gap={1} mb={1.5}>
        <Filter
          activeFilters={activeFilters}
          filtersData={filtersData}
          isDisabled={projects.length === 0}
          setFiltersData={setFiltersData}
        />
        <SearchInput
            items={[]}
            onSearch={console.log}
        />
      </Box>
      {mainProject ? (
        <section>
         <div className={st.items}>
           {otherProjects.map((item: ILoyaltyProject) => (
               <ProjectCard
                   key={item.id}
                   data={item}
                   changeStatus={changeStatus}
                   setChangeStatus={setChangeStatus}
               />
           ))}
         </div>
          {
            hasMore && <Box mt={3} className={'c-flex-center'}>
                <Button onClick={onPageChange} style={'secondary'}>
                  Show More
                </Button>
              </Box>
          }
        </section>
      ) : (
        <p
          className={classNames(
            st.message,
            "c-font-16-20 c-sm-font-20-24 c-fw-500 c-font-color-9",
          )}
        >
          {message}
        </p>
      )}
    </section>
  );
};
