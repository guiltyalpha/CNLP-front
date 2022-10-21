import classnames from "classnames";
import { ReactElement } from "react";
import ReactMarkdown from "react-markdown";
import remarkDirective from "remark-directive";
import remarkDirectiveRehype from "remark-directive-rehype";
import remarkUnwrapImages from "remark-unwrap-images";

import { Button } from "../UI";

import st from "./markdown.module.css";

type Props = {
  children: string
}
export const Markdown = ({
  children,
}: Props) => {
  const customImageBlock = ({ src, alt }: any): ReactElement => {
    const fullUrl = `${process.env.REACT_APP_S3_BUCKET}/${ src }`;

    return (
      <img
        className="lazyload"
        src={ fullUrl }
        alt={ alt }
      />
    );
  };

  const customSection = ({ className, children }: any) => {
    return <section className={ st[className] }>{ children }</section>;
  };

  const customDiv = ({ className, children }: any) => {
    return <div className={ st[className] }>{ children }</div>;
  };

  const customP = ({ children }: any) => {
    return children;
  };

  const customText = ({ children }: any) => {
    const { tag, classname, text } = JSON.parse(children[0]);

    if(tag === "p") {
      return <p className={ classnames({ [st[classname]]: classname }) }>{ text }</p>;
    }
  };

  const customA = ({ children }: any) => {
    const { type, href, title } = JSON.parse(children[0]);

    if(!(type && href && title)) {
      return "";
    }

    if(type === "link") {
      return (
        <a
          className={ st.link }
          rel="noreferrer"
          target="_blank"
          href={ href }
        >
          { title }
        </a>
      );
    }

    if(type === "button") {
      return (
        <Button
          className="c-button"
          style="primary"
          href={ href }
          target="_blank"
        >{ title }</Button>
      );
    }
  };

  return (
    <ReactMarkdown
      className={ st.markdown }
      remarkPlugins={ [remarkDirective, remarkDirectiveRehype, remarkUnwrapImages ] }
      components={ {
        img: customImageBlock,
        div: customDiv,
        section: customSection,
        text: customText as any,
        p: customP as any,
        a: customA as any,
      } }
      unwrapDisallowed
    >
      { children }
    </ReactMarkdown>
  );
};
