import classNames from "classnames";

import { useWindowSize } from "@hooks";

import st from "./labels-group.module.css";

type Props = {
  labels: string[],
  parentWidth: number
};

export const LabelsGroup = ({
  labels,
  parentWidth,
}: Props) => {
  const { width } = useWindowSize();

  return (
    <div>
      <div>
        { labels.length > 0 && labels.map(label => (
          <p className={ classNames(st.label, "c-font-color") } key={ label }>{ label }</p>
        )) }
      </div>

      <p className="c-font-color">{ parentWidth }</p>
    </div>
  );
};
