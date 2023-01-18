import { useMemo, useRef } from "react";
import classNames from "classnames";

import { useWindowSize } from "@hooks";
import { HelperService } from "@services";

import st from "./labels-group.module.css";

interface Ilabel {
  id: number;
  size: number;
  title: string;
}

type Props = {
  labels: string[];
  type?: "basic" | "slice";
};

export const LabelsGroup = ({ labels, type }: Props) => {
  const { width } = useWindowSize();
  const ref = useRef<HTMLDivElement>(null);

  const itemsList = useMemo(() => {
    const items: Ilabel[] = [];

    if (typeof window !== "undefined") {
      labels.forEach((label: string, ii: number) => {
        const labelItemSize = HelperService.getTextWidth(label);

        if (labelItemSize) {
          const labelItemSizeWithPadding = +labelItemSize + 24;

          items.push({
            id: ii,
            size: labelItemSizeWithPadding,
            title: label,
          });
        }
      });

      return items;
    }

    return [];
  }, [labels]);

  const visibleItems = useMemo(() => {
    if (type === "basic") {
      return;
    }

    if (ref && ref.current && ref.current.parentElement) {
      const parentWidth = ref.current.parentElement.offsetWidth;
      const items: Ilabel[] = [];
      let count = 45;

      itemsList.forEach((item: Ilabel) => {
        const summ = count + item.size;

        if (summ < parentWidth) {
          count += item.size;
          items.push(item);
        }
      });

      return items;
    }
  }, [width, itemsList]);

  const leftItemsLength = useMemo(() => {
    if (!visibleItems || type === "basic") {
      return;
    }

    return labels.length - visibleItems.length;
  }, [visibleItems]);

  return (
    <>
      {type === "slice" && (
        <div className={classNames(st.wrapper, st.slice)} ref={ref}>
          <div className={st.labels}>
            {labels.length > 0 &&
              visibleItems &&
              visibleItems.map(label => (
                <p
                  className={classNames(st.label, "c-font-12-16 c-font-color")}
                  key={label.id}
                >
                  {label.title}
                </p>
              ))}
          </div>

          {!!leftItemsLength && (
            <p className={classNames(st.label, "c-font-12-16 c-font-color")}>
              + {leftItemsLength}
            </p>
          )}

          {labels.length > 0 &&
            labels.map(label => (
              <p className={st["label-inv"]} key={label}>
                {label}
              </p>
            ))}
        </div>
      )}

      {type === "basic" && (
        <div className={classNames(st.wrapper, st.basic)}>
          <div className={st.labels}>
            {labels.length > 0 &&
              labels.map(label => (
                <p
                  className={classNames(st.label, "c-font-12-16 c-font-color")}
                  key={label}
                >
                  {label}
                </p>
              ))}
          </div>
        </div>
      )}
    </>
  );
};

LabelsGroup.defaultProps = {
  type: "slice",
} as Partial<Props>;
