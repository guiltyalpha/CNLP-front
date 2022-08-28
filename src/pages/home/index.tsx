import { useEffect, useState, useRef } from "react";
import { useContextSelector } from "use-context-selector";

import { LoggerService, HelperService, HomeService } from "@services";
import { IProjects, IHeroSectionData, IPartner } from "@models";
import { Loader, Button } from "@components";
import { WagmiContext } from "@context";

import { TopSection } from "./components/top-section";
import { ApplySection } from "./components/apply-section";
import { HeroSections } from "./components/hero-section";
import { ProjectGrid } from "./components/project-grid";
import { FAQsSection } from "./components/faqs-section";
import { Partners } from "./components/partners";

export const Home = () => {
  const componentMounted = useRef(true);

  const networks = useContextSelector(WagmiContext, state => state.networks);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [upcomingProjects, setUpcomingProjects] = useState<IProjects[] | null>(null);
  const [liveProjects, setLiveProjects] = useState<IProjects[] | null>(null);
  const [heroSection, setHeroSection] = useState<IHeroSectionData[]>([]);
  const [partners, setPartners] = useState<IPartner[]>([]);

  const getProjects = async () => {
    if(!networks) {
      return;
    }

    try {
      const [allProjects, heroSection, partnersData]: [IProjects[], IHeroSectionData[], IPartner[]] =
        await Promise.all([HomeService.getProjects(), HomeService.getHeroSection(), HomeService.getPartners()]);

      const groupedProjects = HelperService.groupProjects(allProjects, networks);
      const sortedProjects = HelperService.sortProjects(groupedProjects);

      if (componentMounted.current) {
        setLiveProjects(sortedProjects.liveProjects);
        setUpcomingProjects(sortedProjects.upcomingProjects);
        setHeroSection(heroSection);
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
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    getProjects();

    return () => {
      componentMounted.current = false;
    };
  }, []);

  return (
    <>
      { !isLoaded ? (
        <Loader />
      ) : (
        <div>
          <TopSection/>

          { heroSection && heroSection.length > 0 && <HeroSections data={ heroSection }/> }

          { liveProjects && liveProjects.length > 0 && <ProjectGrid projects={ liveProjects } title="Live"/> }

          { upcomingProjects && upcomingProjects.length > 0 && (
            <ProjectGrid
              projects={ upcomingProjects }
              title="Upcoming projects"
              nav={
                <Button
                  style="link"
                  href="/launcher"
                  target="_self"
                >See all</Button>
              }
            />
          ) }

          { partners && partners.length > 0 && <Partners partners={ partners } /> }

          <FAQsSection />

          <ApplySection />
        </div>
      ) }
    </>
  );
};
