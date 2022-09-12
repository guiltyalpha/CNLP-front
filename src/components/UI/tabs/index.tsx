import classnames from "classnames";

import st from "./tabs.module.css";

interface ITab {
  id: number
  tab: string
  title: string
}

type Props = {
  activeTab: string
  tabs: ITab[]
  changeFn: (value: string) => void
}

export const Tabs = ({
  activeTab,
  tabs,
  changeFn,
}: Props) => {
  return (
    <>
      { tabs.length > 0 && (
        <section className={ st.tabs }>
          { tabs.map((tab: ITab) => (
            <button
              className={ classnames(st.tab, { [st["active-tab"]]: activeTab === tab.tab }, "c-font-20-24 c-fw-500") }
              key={ tab.id }
              onClick={ () => changeFn(tab.tab) }
            >
              { tab.title }
            </button>
          ) )}
        </section>
      ) }
    </>
  );
};
