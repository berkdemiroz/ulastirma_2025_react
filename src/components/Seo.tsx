import { type ReactElement } from "react";
import { Helmet } from "react-helmet";

export default function Seo(props: {
  title: string;
  description: string;
}): ReactElement {
  return (
    <>
      <Helmet>
        <title>{props.title}</title>
        <meta name="description" content={props.description} />
      </Helmet>
    </>
  );
}
