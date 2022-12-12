import classnames from "classnames";
import { useRef } from "react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AxisInterval } from "recharts/src/util/types";

import { Loader } from "@components";
import { ChartData } from "@models";

import st from "../charts.module.css";

type Props = {
  isLoaded?: boolean
  title?: string
  value?: string
  data: ChartData[]
  xDataKey: string
  yDataKey: string
  height: number
  label: string
  styled?: boolean
  xAxisLine?: boolean
  xTickLine?: boolean
  yAxisLine?: boolean
  yTickLine?: boolean
  xAxisInterval?: AxisInterval
  mirrorX?: boolean
  mirrorY?: boolean
}

export const CustomAreaChart = ({
  isLoaded,
  title,
  value,
  data,
  xDataKey,
  yDataKey,
  height,
  label,
  xAxisLine,
  xTickLine,
  xAxisInterval,
  yAxisLine,
  yTickLine,
  mirrorX,
  mirrorY,
  styled
}: Props) => {
  const chart = useRef<any>(null);

  return (
    <div className={ st.fix }>
      <section className={ classnames(st.wrapper, "select-none") }>
        { (title || value) && (
          <header
            className={ classnames(st.header, "mb-24") }
            ref={ chart }
          >
            { title && (
              <p className="head-20-28 fw-600 ma-0">{ title }</p>
            )}

            { isLoaded && value &&  (
              <p className="head-20-28 fw-600 ma-0">{ value }</p>
            )}
          </header>
        )}

        <ResponsiveContainer height={ height }>
          <AreaChart
            data={ data }
          >
            <defs>
              <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#88f696" stopOpacity={ .9 }/>
                <stop offset="61%" stopColor="#88f696" stopOpacity={ .3 }/>
                <stop offset="95%" stopColor="#88f696" stopOpacity={ .1 }/>
              </linearGradient>
            </defs>

            <XAxis
              mirror={ mirrorX }
              dataKey={ xDataKey }
              tickLine={ xTickLine }
              axisLine={ xAxisLine }
              interval={ xAxisInterval }
              tick={ { fill: "rgb(255 255 255 / 20%)", fontSize: "12px" } }
              stroke="rgb(255 255 255 / 20%)"
            />

            <YAxis
              dataKey={ yDataKey }
              tick={ <CustomizedAxisTick customLabel={ label }/> }
              mirror={ mirrorY }
              padding={ { bottom: 2 } }
              tickLine={ yTickLine }
              axisLine={ yAxisLine }
              tickCount={ 5 }
              hide={ !yAxisLine }
              stroke="rgb(255 255 255 / 20%)"
            />

            <Tooltip
              content={ <CustomTooltip customLabel={ label }/> }
              cursor={ false }
              wrapperStyle={ { outline: "none" } }
            />

            <Area
              type="monotone"
              dot={ <CustomizedDot /> }
              activeDot={ false }
              fillOpacity={ .2 }
              dataKey={ yDataKey }
              stroke="transparent"
              fill="url(#colorPv)"
            />
          </AreaChart>
        </ResponsiveContainer>

        { !isLoaded && (
          <Loader />
        ) }
      </section>
    </div>
  );
};

CustomAreaChart.defaultProps = {
  styled: true,
  mirrorX: false,
  mirrorY: false,
  xAxisLine: true,
  xTickLine: true,
  xAxisInterval: "preserveStartEnd",
  yAxisLine: true,
  yTickLine: true
} as Partial<Props>;

const CustomTooltip: any = ({ active, payload, label, customLabel }: { active: boolean, payload: any, label: string, customLabel: string } ) => {
  if (active && payload && payload.length) {
    return (
      <p className={ st.tooltip }>{`${ payload[0].payload.name } - ${ payload[0].value }${ customLabel }`}</p>
    );
  }

  return null;
};

const CustomizedAxisTick: any = ({ x, y, payload, customLabel }: { x: number, y: number, payload: any, customLabel: string }) => {
  if(payload.value === 0) {
    return null;
  }

  return (
    <g transform={ `translate(${ x },${ y })` }>
      <text
        x={ 0 }
        y={ 0 }
        dy={ 16 }
        textAnchor="start"
        fill="#fafafa"
      >
        {/* { customLabel }{ payload.value } */}
      </text>
    </g>
  );
};

const CustomizedDot = (props: any) => {
  const { cx, cy, stroke, payload, value } = props;

  return (
    <svg x={ cx - 3 } y={ cy - 3 } width={ 6 } height={ 6 } fill="#5B9E64" viewBox="0 0 3 4">
      <circle cx="1.5" cy="2" r="1.5" fill="#5B9E64"/>
    </svg>
  );
};

export default CustomAreaChart;