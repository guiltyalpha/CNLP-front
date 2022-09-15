import { useMemo, useRef } from "react";
import classNames from "classnames";

import { useWindowSize } from "@hooks";
import { ELoyaltyTaskSize, TLoyaltyTaskType, ELoyaltyTaskTitle } from "@models";

import st from "./labels-group.module.css";

type Props = {
  labels: TLoyaltyTaskType[],
  type?: "basic" | "slice"
};

export const LabelsGroup = ({
  labels,
  type,
}: Props) => {
  const { width } = useWindowSize();
  const ref = useRef<HTMLDivElement>(null);

  const visibleItems = useMemo(() => {
    if(type === "basic") {
      return;
    }

    if(ref && ref.current && ref.current.parentElement) {
      const parentWidth = ref.current.parentElement.offsetWidth;
      const items: string[] = [];
      let count = 40;

      labels.forEach((label: TLoyaltyTaskType) => {
        const labelWidth = ELoyaltyTaskSize[label];
        const summ = count + +labelWidth;

        if(summ < parentWidth) {
          count += ELoyaltyTaskSize[label];
          items.push(label);
        }
      });

      return items;
    }

    return;
  }, [width]);

  const leftItemsLength = useMemo(() => {
    if(!visibleItems || type === "basic") {
      return;
    }

    return labels.length - visibleItems.length;
  }, [visibleItems]);

  return (
    <>
      { type === "slice" && (
        <div
          className={ st.wrapper }
          ref={ ref }
        >
          <div className={ st.labels }>
            { labels.length > 0 && visibleItems && visibleItems.map(label => (
              <p className={ classNames(st.label, "c-font-12-16 c-font-color") } key={ label }>{ (ELoyaltyTaskTitle as any)[label] }</p>
            )) }
          </div>

          { !!leftItemsLength && (
            <p className={ classNames(st.label, "c-font-12-16 c-font-color") }>+ { leftItemsLength }</p>
          ) }
        </div>
      ) }

      { type === "basic" && (
        <div className={ classNames(st.wrapper, st.basic) }>
          <div className={ st.labels }>
            { labels.length > 0 && labels.map(label => (
              <p className={ classNames(st.label, "c-font-12-16 c-font-color") } key={ label }>{ (ELoyaltyTaskTitle as any)[label] }</p>
            )) }
          </div>
        </div>
      ) }
    </>
  );
};

LabelsGroup.defaultProps = {
  type: "slice"
} as Partial<Props>;
