import { useRef, useState, useLayoutEffect } from "react";

import { Box } from "@mui/material";

import { useWindowSize } from "@hooks";
import { LabelsGroup } from "@components";

export const ActiveProjects = () => {
  const labels: string[] = ["quest", "suggestion", "social interaction", "refer friend", "visit site"];

  const { width } = useWindowSize();

  const ref = useRef<HTMLElement>(null);
  const [itemWidth, setItemWidth] = useState<number>(0);

  useLayoutEffect(() => {
    if(ref && ref.current) {
      setItemWidth(ref.current.offsetWidth);
    }
  }, [width]);

  return (
    <section ref={ref}>
      <Box
        component="h3"
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
      >Your Alpha Loyalty projects</Box>

      <LabelsGroup labels={ labels } parentWidth={ itemWidth } />
    </section>
  );
};
