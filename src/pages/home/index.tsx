import { useEffect, useState, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import { Helmet } from "react-helmet";

import { LoggerService, HelperService } from "@services";
import { IProjects, IPartner } from "@models";
import { WagmiContext, ApiContext } from "@context";
import { Loader } from "@components";

import { TopSection } from "./components/top-section";

import { Ecosystem } from "./components/ecosystem";
import { Launcher } from "./components/launcher-section";
import { AlphaLoyalty } from "./components/alpha-loyalty-section";
import { LaunchBlockchain } from "./components/launch-blockchain-section";
import { AlphaBox } from "./components/alphabox-section";
import { Partners } from "./components/partners";
import { FAQsSection } from "./components/faqs-section";
import { ApplySection } from "./components/apply-section";

export const Home = () => {
  const componentMounted = useRef(true);

  const getHomeProjectsData = useContextSelector(ApiContext, state => state.getHomeProjectsData);
  const getHomePartnersData = useContextSelector(ApiContext, state => state.getHomePartnersData);

  const networks = useContextSelector(WagmiContext, state => state.networks);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [endedProjects, setEndedProjects] = useState<IProjects[] | null>(null);
  const [partners, setPartners] = useState<IPartner[]>([]);

  const getProjects = async () => {
    if(!networks|| !getHomeProjectsData || !getHomePartnersData) {
      return;
    }

    try {
      const [allProjects, partnersData] = await Promise.all([getHomeProjectsData(), getHomePartnersData()]);
      const groupedProjects = HelperService.groupProjects(allProjects.data, networks);

      if (componentMounted.current) {
        setEndedProjects(groupedProjects.previousProjects);
        setPartners(partnersData.data);
      }
    } catch (err: any) {
      LoggerService.error("Error during getting projects on home page", err);
    } finally {
      if (componentMounted.current) {
        setIsLoaded(true);
      }
    }
  };

  useEffect(() => {
    getProjects();

    return () => {
      componentMounted.current = false;
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Home</title>
      </Helmet>

      { !isLoaded ? (
        <Loader />
      ) : (
        <div>
          <TopSection/>

          <Ecosystem />

          <Launcher data={ endedProjects } />

          <AlphaLoyalty />

          <LaunchBlockchain />

          <AlphaBox />

          { partners && partners.length > 0 && <Partners partners={ partners } /> }

          <FAQsSection />

          <ApplySection />
        </div>
      ) }
    </>
  );
};
