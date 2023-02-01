import { InfoCard } from "@components";
import { Helmet } from "react-helmet";

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Not found</title>
      </Helmet>

      <InfoCard
        title="Page not found..."
        subTitle="Sorry, the page you are looking for doesn't exist"
        subTitle2="or has been moved."
        href="/"
        actionName="Back to Homepage"
      />
    </>
  );
};

export default NotFound;
