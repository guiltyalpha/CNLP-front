import { InfoCard } from "@components";
import { t, Trans } from "@lingui/macro";
import { Helmet } from "react-helmet";

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Not found</title>
      </Helmet>

      <InfoCard
        title={t({ id: "Page not found...", message: "Page not found..." })}
        subTitle={t({
          id: "Sorry, the page you are looking for doesn't exist",
          message: "Sorry, the page you are looking for doesn't exist",
        })}
        subTitle2={t({
          id: "or has been moved.",
          message: "or has been moved.",
        })}
        href="/"
        actionName={t({ id: "Back to Homepage", message: "Back to Homepage" })}
      />
    </>
  );
};

export default NotFound;
