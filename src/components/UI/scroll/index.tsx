import React, { useEffect, useRef, useState } from "react";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";

interface Props {
  children: any
  scrollTo?: React.MutableRefObject<any>
  type?: "primary" | "table"
}

export const Scroll = ({
  children,
  scrollTo,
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
          overflowBehavior: {
            x: "hidden",
            y: "scroll"
          },
          scrollbars: {
            autoHide: "never",
            clickScrolling: true,
          },
          autoUpdateInterval: 33
        }
      }
    >
      { children }
    </OverlayScrollbarsComponent>
  );
};
