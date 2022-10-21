import { useMemo } from "react";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";

import { Button, SocialMedia, Status, Image } from "@components";
import { WagmiContext } from "@context";
import { IProjectData } from "@models";

import st from "../../projects.module.css";

type Props = {
  projectData: IProjectData
};

export const Header = ({
  projectData,
}: Props) => {
  const networks = useContextSelector(WagmiContext, state => state.networks);

  const network = useMemo(() => {
    if(!networks) {
      return;
    }

    const network = networks.find((n: any) => n.chainId === projectData.project.chainId);

    return network;
  }, [projectData]);

  return (
    <header className="c-font-color">
      <Box sx={ { display: "flex", alignItems: "center", flexWrap: "wrap" } }>
        { projectData.project?.status &&
          <Box
            mr={ 1.5 }
            mb={ 1 }
          >
            <Status status={ projectData.project.status } />
          </Box>
        }

        { projectData.project?.isNFT != undefined &&
          <Box
            mr={ 1.5 }
            mb={ 1 }
          >
            <Status value={ projectData.project?.isNFT ? "NFT SALE" : "TOKEN SALE" } />
          </Box>
        }

        { network && (
          <Box
            className={ st.network }
            mb={ 1 }
          >
            <img
              className="lazyload"
              src={ network.icon }
              alt={ network.name }
            />
          </Box>
        ) }
      </Box>

      <Box mt={ { sm: .75 } }>
        <h1 className="c-font-32-38 c-sm-font-48-56">{ projectData.project?.projectName }</h1>
      </Box>

      <Box mt={ { xs: 1, sm: 1.75 } }>
        <p className="c-font-16-22 c-sm-font-20-24">{ projectData.project?.shortDescription }</p>
      </Box>

      { projectData.project?.media?.length > 0 && (
        <Box mt={ 1.87 }>
          { projectData.project.media.map((media, im: number) => (
            <SocialMedia
              key={ im }
              size="20"
              align="left"
              web={ media.projectSite }
              instagram={ media.instagram }
              telegram={ media.telegram }
              discord={ media.discord }
              twitter={ media.twitter }
              facebook={ media.facebook }
              reddit={ media.reddit }
              github={ media.github }
              linkedin={ media.linkedin }
              youtube={ media.youtube }
              medium={ media.medium }
            />
          )) }
        </Box>
      ) }

      { projectData.project?.participateButton && (
        <Box mt={ 3 }>
          <Button
            style="secondary"
            href={ projectData.project.participateButton }
            target="_blank"
          >
            Buy Now
          </Button>
        </Box>
      ) }

      { projectData.project?.backgroundImage && (
        <Box
          className={ st.image }
          mt={ 3 }
        >
          <Image src={ projectData.project?.backgroundImage } alt={ projectData.project?.projectName }/>
        </Box>
      ) }
    </header>
  );
};
