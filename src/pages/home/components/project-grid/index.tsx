import { ReactElement } from "react";
import { Box } from "@mui/material";
import { Splide, SplideTrack, SplideSlide } from "@splidejs/react-splide";
import classnames from "classnames";

import { HelperService, DateService } from "@services";
import { IProjects } from "@models";

import { Icon, ProjectCard } from "@components";

import st from "./project-grid.module.css";

type Props = {
  projects: IProjects[];
  title: string;
  nav?: ReactElement;
};

export const ProjectGrid = ({ projects, title, nav }: Props) => {
  return (
    <Box
      id="upcoming-project"
      component="section"
      className={st.wrapper}
      mt={{ xs: 5, sm: 7.5 }}
    >
      <header className={st.header}>
        <Box
          className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
          component="h3"
          mr={1}
        >
          {title}
        </Box>

        {nav && (
          <Box className={st["see-more"]} mr={{ xs: 1, sm: 2, xl: 5.87 }}>
            {nav}
          </Box>
        )}
      </header>

      {projects.length > 0 && (
        <Splide
          className={st["slider-wrapper"]}
          options={{
            rewind: false,
            fixedWidth: "256px",
            gap: 12,
            pagination: false,
            trimSpace: false,
            mediaQuery: "min",
            perPage: 1,
            perMove: 1,
            flickPower: 300,
            breakpoints: {
              570: {
                perPage: 2,
                perMove: 2,
              },
              850: {
                perPage: 3,
                perMove: 3,
              },
            },
          }}
          tag="section"
          hasTrack={false}
        >
          <div className={st.list}>
            <SplideTrack>
              {projects.map(data => (
                <SplideSlide key={data.id}>
                  <ProjectCard
                    id={data.id}
                    linkTitle={data.linkTitle}
                    img={data.previewImage}
                    network={data.network as any}
                    raise={
                      data.hardcap
                        ? `${HelperService.addNumberSeparator(data.hardcap)} ${
                            data.projectCurrency
                          }`
                        : ""
                    }
                    status={data.status}
                    saleDate={DateService.formatDateWithYear(
                      data.projectStartAt,
                    )}
                    projectName={data.projectName}
                    isNFT={data.isNFT}
                  />
                </SplideSlide>
              ))}
            </SplideTrack>

            <div className={classnames(st.nav, "splide__arrows")}>
              <button
                className={classnames(
                  st.btn,
                  "splide__arrow splide__arrow--prev",
                )}
                style={{ transform: "rotate(90deg)" }}
              >
                <Icon size="16" name="menu-select" />
              </button>

              <button
                className={classnames(
                  st.btn,
                  "splide__arrow splide__arrow--next",
                )}
                style={{ transform: "rotate(-90deg)" }}
              >
                <Icon size="24" name="menu-select" />
              </button>
            </div>
          </div>
        </Splide>
      )}

      <Box className={st.footer} component="footer" mt={1.5}>
        {nav && <Box>{nav}</Box>}
      </Box>
    </Box>
  );
};
