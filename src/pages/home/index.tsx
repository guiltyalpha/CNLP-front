import { useEffect, useState, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import { Helmet } from "react-helmet";

import { LoggerService } from "@services";
import { IPartner } from "@models";
import { WagmiContext, ApiContext } from "@context";
import { Loader } from "@components";

import { TopSection } from "./components/top-section";

import { Ecosystem } from "./components/ecosystem";
import { Launcher } from "./components/launcher-section";
import { AlphaLoyalty } from "./components/alpha-loyalty-section";
import { LaunchBlockchain } from "./components/launch-blockchain-section";
import { AlphaBox } from "./components/alphabox-section";
import { Partners } from "./components/partners";
import { ApplySection } from "./components/apply-section";

import st from "./home.module.css";

export const Home = () => {
  const componentMounted = useRef(true);

  const getHomePartnersData = useContextSelector(ApiContext, state => state.getHomePartnersData);

  const networks = useContextSelector(WagmiContext, state => state.networks);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [partners, setPartners] = useState<IPartner[]>([]);

  const getProjects = async () => {
    if(!networks || !getHomePartnersData) {
      return;
    }

    try {
      const { data: partnersData } = await getHomePartnersData();

      if (componentMounted.current) {
        setPartners(partnersData);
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
        <title>Multichain Ecosystem for Boosting Crypto Portfolio</title>
      </Helmet>

      <div className={ st.wrapper }>
        { !isLoaded ? (
          <Loader />
        ) : (
          <>
            <TopSection/>

            <Ecosystem />

            <Launcher />

            <AlphaLoyalty />

            <LaunchBlockchain />

            <AlphaBox />

            { partners && partners.length > 0 && <Partners partners={ partners } /> }

            <ApplySection />
          </>
        ) }
      </div>
    </>
  );
};
