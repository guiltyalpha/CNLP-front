import { useMemo } from "react";
import { arc } from "d3-shape";
import { scaleLinear } from "d3-scale";
import { Box } from "@mui/material";

import { ILevel } from "@models";

import st from "./gauge.module.css";

type Props = {
  totalTokens: number
  currentLevel: ILevel | null
  levels: ILevel[]
  nextLevel: ILevel | null
}

export const Gauge = ({
  totalTokens,
  currentLevel,
  levels,
  nextLevel,
}: Props) => {
  const currentLevelParts = useMemo(() => {
    return levels.filter((level: ILevel) => level.name === currentLevel?.name);
  }, [levels, currentLevel]);

  const min = useMemo(() => {
    return currentLevelParts[0].tokensFrom;
  }, [currentLevelParts]);

  const max = useMemo(() => {
    if(!nextLevel) {
      return currentLevelParts[currentLevelParts.length - 1].tokensFrom;
    }

    return nextLevel?.tokensFrom;
  }, [nextLevel, currentLevelParts]);

  const percentScale = useMemo(() => {
    return scaleLinear()
      .domain([min, max])
      .range([0, 1]);
  }, [min, max]);

  const getCoordsOnArc = (angle: number, offset=10) => [
    Math.cos(angle - (Math.PI / 2)) * offset,
    Math.sin(angle - (Math.PI / 2)) * offset,
  ];

  const levelPartsCentres = useMemo(() => {
    const levelPartsPos = currentLevelParts.map((level: ILevel) => {
      const percent = percentScale(level.tokensFrom);

      const angleScale = scaleLinear()
        .domain([0, 1])
        .range([-Math.PI / 1.9, Math.PI / 1.9])
        .clamp(true);

      const angle = angleScale(percent);

      const markerLocation = getCoordsOnArc(
        angle,
        150 - ((150 - 145) / 1.9),
      );

      return [...markerLocation, level.number];
    } );

    levelPartsPos.shift();

    return levelPartsPos;
  }, [currentLevelParts, percentScale]);

  const levelDecorCentres = useMemo(() => {
    const levelPartsPos = currentLevelParts.map((level: ILevel) => {
      const percent = percentScale(level.tokensFrom);

      const angleScale = scaleLinear()
        .domain([0, 1])
        .range([-Math.PI / 1.9, Math.PI / 1.9])
        .clamp(true);

      const angle = angleScale(percent);

      const markerLocation = getCoordsOnArc(
        angle,
        143 - ((143 - 138) / 1.9),
      );

      return markerLocation;
    } );

    levelPartsPos.shift();

    return levelPartsPos;
  }, [currentLevelParts, percentScale]);

  const markerLocation = useMemo(() => {
    const percent = percentScale(totalTokens);

    const angleScale = scaleLinear()
      .domain([0, 1])
      .range([-Math.PI / 1.9, Math.PI / 1.9])
      .clamp(true);

    const angle = angleScale(percent);

    const markerLocation = getCoordsOnArc(
      angle,
      136 - ((136 - 131) / 1.9),
    );

    return markerLocation;
  }, [max, totalTokens]);

  const arcPath = useMemo(() => {
    const backgroundArc = arc()
      .innerRadius(136)
      .outerRadius(131)
      .startAngle(-Math.PI / 1.9)
      .endAngle(Math.PI / 1.9)
      .padAngle(0)
      .cornerRadius(0);

    //@ts-ignore
    return backgroundArc();
  }, []);

  const filledArcPath = useMemo(() => {
    const percent = percentScale(totalTokens);

    const angleScale = scaleLinear()
      .domain([0, 1])
      .range([-Math.PI / 1.9, Math.PI / 1.9])
      .clamp(true);

    const angle = angleScale(percent);

    const filledArc = arc()
      .innerRadius(136)
      .outerRadius(131)
      .startAngle(-Math.PI / 1.9)
      .endAngle(angle)
      .cornerRadius(1);

    //@ts-ignore
    return filledArc();
  }, [max, totalTokens]);

  return (
    <div className={ st.wrapper }>
      <div className={ st.cont }>
        <p className="c-font-16-22 c-fw-500 c-font-color">{ currentLevel?.name }, { currentLevel?.number } level</p>
        <p className="c-font-grad c-font-32-36 c-inline-block">{ totalTokens }AL</p>
      </div>

      <svg
        width="301px"
        height="209px"
      >
        <defs>
          <linearGradient id="colorGauge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D0E356" stopOpacity={ 1 }/>
            <stop offset="100%" stopColor="#87F696" stopOpacity={ 1 }/>
          </linearGradient>
        </defs>

        <path
          fill="#000"
          d={ arcPath }
          style={ { transform: "translate(50%, 86%)" } }
        />

        <path
          d={ filledArcPath }
          fill="url(#colorGauge)"
          style={ { transform: "translate(50%, 86%)" } }
        />

        <circle
          cx={ markerLocation[0] }
          cy={ markerLocation[1] }
          r="6"
          fill="#D0E356"
          style={ { transform: "translate(50%, 86%)" } }
        />

        { levelPartsCentres.map((part) => {
          return (
            <text
              key={ part[2] }
              x={ part[0] }
              y={ part[1] }
              fill="rgba(255, 255, 255, 0.3)"
              textAnchor="middle"
              rotate={ Math.round(part[0] / 2) }
              style={ { transform: "translate(50.5%, 85.5%)", fontSize: "10px", } }
            >
              { part[2] }
            </text>
          );
        } ) }

        { levelDecorCentres.map((part, pi) => {
          return (
            <text
              key={ pi }
              x={ part[0] }
              y={ part[1] }
              fill="rgba(255, 255, 255, 0.3)"
              textAnchor="start"
              rotate={ Math.round(part[0] / 2) }
              style={ { transform: "translate(50%, 86%)", fontSize: "5px" } }
            >
              |
            </text>
          );
        } ) }
      </svg>

      <Box
        className={ st.footer }
        mt={ -1 }
      >
        { currentLevel && (
          <div className={ st.item }>
            <p className="c-font-12-16 c-font-color">{ currentLevel.tokensFrom }AL</p>
            <p className="c-font-12-16 c-font-color-2">{ currentLevel.name }</p>
          </div>
        ) }

        { nextLevel && (
          <div className={ st.item }>
            <p className="c-font-12-16 c-font-color">{ nextLevel.tokensFrom }AL</p>
            <p className="c-font-12-16 c-font-color-2">{ nextLevel.name }</p>
          </div>
        ) }
      </Box>
    </div>
  );
};
