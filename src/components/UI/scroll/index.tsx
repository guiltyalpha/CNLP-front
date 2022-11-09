import React, { useEffect, useRef, useState } from "react";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { OverflowBehavior } from "overlayscrollbars";

interface Props {
  children: any
  scrollTo?: React.MutableRefObject<any>
  type?: "primary" | "table"
  overflowBehavior?: {
    x?: OverflowBehavior | undefined;
    y?: OverflowBehavior | undefined;
  } | undefined;
}

export const Scroll = ({
  children,
  scrollTo,
  overflowBehavior,
  type,
}: Props) => {
  const scroll = useRef(null);
  const [scrollObj] = useState<any>(null);

  const scrollToPosition = (positions: number) => {
    if(scroll.current) {

      const scrollInstance = (scroll.current as any).osInstance();
      scrollInstance.scroll({ y: positions });
    }
  };

  useEffect(() => {
    if(scrollTo) {
      scrollTo.current = scrollToPosition;
    }
  }, [scrollObj]);

  return (
    <OverlayScrollbarsComponent
      className={ `scroll-${ type }` }
      ref={ scroll }
      options={
        {
          paddingAbsolute: true,
          overflowBehavior: overflowBehavior,
          scrollbars: {
            autoHide: "leave",
            dragScrolling: true,
            clickScrolling: true,
            touchSupport: true,
          },
          autoUpdateInterval: 33
        }
      }
    >
      { children }
    </OverlayScrollbarsComponent>
  );
};

Scroll.defaultProps = {
  overflowBehavior: {
    x: "hidden",
    y: "scroll",
  }
} as Partial<Props>;
