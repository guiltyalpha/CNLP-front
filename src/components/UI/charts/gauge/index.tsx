import { arc } from "d3-shape";
import { scaleLinear } from "d3-scale";
import classnames from "classnames";
import { Box } from "@mui/material";

import st from "./gauge.module.css";

type Props = {
  value: number
  min: number
  max: number
  label: string
  units: any
}

export const Gauge = ({
  value,
  min,
  max,
  label,
  units,
}: Props) => {
  const backgroundArc = arc()
    .innerRadius(136)
    .outerRadius(131)
    .startAngle(-Math.PI / 1.9)
    .endAngle(Math.PI / 1.9)
    .padAngle(0)
    .cornerRadius(0);

  //@ts-ignore
  const arcPath = backgroundArc();

  const percentScale = scaleLinear()
    .domain([min, max])
    .range([0, 1]);

  const percent = percentScale(value);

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
  const filledArcPath = filledArc();

  const markerLocation = getCoordsOnArc(
    angle,
    136 - ((136 - 131) / 1.85),
  );

  return (
    <div className={ st.wrapper }>
      <p className={ classnames(st["lvl-l"], "c-font-10-14") }>5lvl</p>
      <p className={ classnames(st["lvl-r"], "c-font-10-14") }>6lvl</p>

      <div className={ st.cont }>
        <p className="c-font-16-22 c-fw-500 c-font-color">Shiller, 6 level</p>
        <p className="c-font-grad c-font-32-36 c-inline-block">421.87AL</p>
      </div>

      <svg
        width="281px"
        height="189px"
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
          style={ { transform: "translate(50%, 82%)" } }
        />

        <path
          d={ filledArcPath }
          fill="url(#colorGauge)"
          style={ { transform: "translate(50%, 82%)" } }
        />

        <circle
          cx={ markerLocation[0] }
          cy={ markerLocation[1] }
          r="6"
          fill="#D0E356"
          style={ { transform: "translate(50%, 82%)" } }
        />
      </svg>

      <Box
        className={ st.footer }
        mt={ -2 }
      >
        <div className={ st.item }>
          <p className="c-font-12-16 c-font-color">90AL</p>
          <p className="c-font-12-16 c-font-color-2">Shiller</p>
        </div>

        <div className={ st.item }>
          <p className="c-font-12-16 c-font-color">130AL</p>
          <p className="c-font-12-16 c-font-color-2">Ape</p>
        </div>
      </Box>
    </div>
  );
};

const getCoordsOnArc = (angle: number, offset=10) => [
  Math.cos(angle - (Math.PI / 2)) * offset,
  Math.sin(angle - (Math.PI / 2)) * offset,
];
