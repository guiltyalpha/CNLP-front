import classnames from "classnames";

import st from "./tabs.module.css";

interface ITab {
  id: number;
  tab: string;
  title: string;
}

type Props = {
  type: "primary" | "secondary";
  activeTab: string;
  tabs: ITab[];
  changeFn: (value: string) => void;
};

export const Tabs = ({ type, activeTab, tabs, changeFn }: Props) => {
  return (
    <>
      {tabs.length > 0 && (
        <section
          className={classnames({
            [st.tabs]: type === "primary",
            [st["tabs-s"]]: type === "secondary",
          })}
        >
          {tabs.map((tab: ITab) => (
            <button
              className={classnames({
                [st.tab]: type === "primary",
                [st["tab-s"]]: type === "secondary",
                [st["active-tab"]]: activeTab === tab.tab && type === "primary",
                [st["active-tab-s"]]:
                  activeTab === tab.tab && type === "secondary",
                ["c-font-20-24 c-fw-500"]: type === "primary",
                ["c-font-14-20"]: type === "secondary",
              })}
              key={tab.id}
              onClick={() => changeFn(tab.tab)}
            >
              {tab.title}
            </button>
          ))}
        </section>
      )}
    </>
  );
};

Tabs.defaultProps = {
  type: "primary",
} as Partial<Props>;
