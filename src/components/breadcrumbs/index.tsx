import { FC, useMemo } from "react";
import classnames from "classnames";
import { Link } from "react-router-dom";

import { Icon } from "@components";

import st from "./breadcrumbs.module.css";

interface ILink {
  id: number;
  title: string | null | undefined;
  link: string | null;
}

interface BreadCrumbsProps {
  links: ILink[];
}

export const BreadCrumbs: FC<BreadCrumbsProps> = ({ links }) => {
  const activeItems = useMemo(() => {
    return links.splice(0, links.length - 1);
  }, [links]);

  return (
    <div className={st.list}>
      {activeItems.map((link: ILink) => (
        <Link
          to={link.link || ""}
          className={classnames(st.link, st.active, "c-font-14-20")}
          key={link.id}
        >
          <span>{link.title}</span>

          <Icon name="slider-arrow" size="13" />
        </Link>
      ))}

      <p className={classnames(st.link, "c-font-14-20")}>
        <span>{links[links.length - 1].title}</span>
      </p>
    </div>
  );
};
