import { useRef, useState, useMemo } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Splide, SplideTrack, SplideSlide } from "@splidejs/react-splide";

import { HelperService, DateService } from "@services";
import { Button, Icon, ProjectCard } from "@components";
import { IProjects } from "@models";

type Props = {
  data: IProjects[] | null
}

import st from "./launcher.module.css";

export const Launcher = ({
  data,
}: Props) => {
  const slider = useRef(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const imageObj = useMemo(() => {
    if(data) {
      return data[currentIndex];
    }

    return null;
  }, [currentIndex]);

  return (
    <Box
      className={ classnames(st.wrapper, "c-wrap") }
      mb={ { xs: 6, sm: 12.5 } }
    >
      <div className={ st.container }>
        <div className={ st.content }>
          <Box
            className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
            component="h3"
            mb={ 1.5 }
          >Guaranteed & lottery-free allocations for real users</Box>

          <p className="c-font-14-20 c-sm-font-20-24 c-font-color">We developed an easy and secure way to provide allocations to all our users. A sophisticated scoring system allows all investors to get an allocation in our presales.</p>
        </div>

        <div className={ st.slider }>
          <div className={ st.decor }>
            { imageObj && (
              <img
                className="lazyload"
                src={ imageObj.previewImage }
                alt={ imageObj.projectName }
              />
            ) }
          </div>

          { data && data.length > 1 && (
            <Splide
              ref={ slider }
              options={ {
                rewind: false,
                fixedWidth: "256px",
                gap: 12,
                pagination: false,
                trimSpace: false,
                mediaQuery: "min",
                flickPower: 300,
                breakpoints: {
                  768: {
                    fixedWidth: "",
                    gap: "12px",
                    perPage: 1,
                    perMove: 1,
                    pagination: true,
                  },
                }
              } }
              tag="section"
              hasTrack={ false }
              onMoved={ (slide, index) => {
                setCurrentIndex(index);
              } }
            >
              <div className={ st.list }>
                <SplideTrack>
                  { data.map((data, id) => (
                    <SplideSlide key={ id }>
                      <ProjectCard
                        id={ data.id }
                        linkTitle={ data.linkTitle }
                        img={ data.previewImage }
                        network={ data.network }
                        raise={ data.hardcap ? `${ HelperService.addNumberSeparator(data.hardcap) } ${ data.projectCurrency }` : ""}
                        status={ data.status }
                        saleDate={ DateService.formatDateWithYear(data.projectStartAt) }
                        projectName={ data.projectName }
                        isNFT={ data.isNFT }
                      />
                    </SplideSlide>
                  ))}
                </SplideTrack>

                <div className={ classnames(st.nav, "splide__arrows") }>
                  <button className={ classnames(st.btn, "splide__arrow splide__arrow--prev") }>
                    <Icon
                      size="24"
                      name="arrow-straight"
                      style={ { transform: "rotate(-90deg)" } }
                    />
                  </button>

                  <button className={ classnames(st.btn, "splide__arrow splide__arrow--next") }>
                    <Icon
                      size="24"
                      name="arrow-straight"
                      style={ { transform: "rotate(90deg)" } }
                    />
                  </button>
                </div>
              </div>
            </Splide>
          ) }

          { data && data.length === 1 && (
            <div className={ st.card }>
              <ProjectCard
                id={ data[0].id }
                linkTitle={ data[0].linkTitle }
                img={ data[0].previewImage }
                network={ data[0].network }
                raise={ data[0].hardcap ? `${ HelperService.addNumberSeparator(data[0].hardcap) } ${ data[0].projectCurrency }` : ""}
                status={ data[0].status }
                saleDate={ DateService.formatDateWithYear(data[0].projectStartAt) }
                projectName={ data[0].projectName }
                isNFT={ data[0].isNFT }
              />
            </div>
          ) }
        </div>

        <Box
          className={ st.footer }
          mt={ { xs: 2, sm: 3 } }
        >
          <Button
            className={ st.button }
            style="secondary"
            href="/launcher"
            target="_self"
          >View Presales</Button>
        </Box>
      </div>
    </Box>
  );
};
