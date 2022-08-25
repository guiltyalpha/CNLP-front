import React from "react";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";

import { IDropListItem, INetwork, IAllocationsData, IStatusAllocation } from "@models";
import { Select, Button } from "@components";
import { WalletContext } from "@context";

import { Placeholder } from "./placeholder";
import { ClaimGrid } from "./claim-grid";

import st from "./allocations.module.css";

type Props = {
  chainFilterStatuses: IStatusAllocation[]
  activeChainFilterStatus: number
  selectedChainId: number | null
  listOfNetworks: IDropListItem[]
  networkSelect: React.MutableRefObject<any>
  dataLoaded: boolean
  fetchError: boolean
  allocatiosData: IAllocationsData
  chainId: number | null
  projectAbi: any
  network: INetwork | null
  fetchData: () => Promise<void>
  handleNetworkChange: (chainId: number) => Promise<void>
  setActiveChainFilterStatus: React.Dispatch<React.SetStateAction<number>>
}

export const Allocations = ({
  chainFilterStatuses,
  activeChainFilterStatus,
  selectedChainId,
  listOfNetworks,
  networkSelect,
  dataLoaded,
  fetchError,
  allocatiosData,
  chainId,
  projectAbi,
  network,
  fetchData,
  handleNetworkChange,
  setActiveChainFilterStatus,
}: Props) => {
  const isWalletConnected = useContextSelector(WalletContext, state => state.isWalletConnected);

  return (
    <>
      { isWalletConnected && (
        <>
          <section className={ st["items-head"] }>
            <p className="c-font-color c-font-16-22 c-sm-font-24-30 c-md-font-32-38 c-fw-500 c-user-select-none">Your</p>

            <Select
              selectedValue={ activeChainFilterStatus }
              items={ chainFilterStatuses }
              onSelected={ setActiveChainFilterStatus }
            />

            <p className="c-font-color c-font-16-22 c-sm-font-24-30 c-md-font-32-38 c-fw-500 c-user-select-none">allocations in</p>

            { selectedChainId && listOfNetworks.length > 0 && networkSelect && (
              <Select
                selectedValue={ selectedChainId }
                items={ listOfNetworks }
                // eslint-disable-next-line @typescript-eslint/no-misused-promises
                onSelected={ (newNetworkId) => handleNetworkChange(newNetworkId) }
                isLoaded={ dataLoaded }
                accessor={ networkSelect }
              />
            ) }
          </section>

          { !dataLoaded && (
            <Box mt={ 2 }>
              <Placeholder loaded={ false }/>
            </Box>
          ) }

          { dataLoaded && !fetchError && (allocatiosData as any)[chainFilterStatuses[activeChainFilterStatus].type].length > 0 && (
            <ClaimGrid
              type={ chainFilterStatuses[activeChainFilterStatus].type }
              list={ (allocatiosData as any)[chainFilterStatuses[activeChainFilterStatus].type] }
              chainId={ chainId }
              projectAbi={ projectAbi }
              network={ network }
              // eslint-disable-next-line @typescript-eslint/no-misused-promises
              onSuccess={ () => fetchData() }
            />
          ) }

          { dataLoaded && !fetchError && (allocatiosData as any)[chainFilterStatuses[activeChainFilterStatus].type].length === 0 && (
            <Box mt={ 2 }>
              <Placeholder
                title={ `You don't have any ${ chainFilterStatuses[activeChainFilterStatus].name.toLocaleLowerCase() }` }
                subtitle={ `${ (listOfNetworks.find(el => el.value === chainId))?.name } projects yet` }
              />
            </Box>
          ) }

          { dataLoaded && fetchError && (
            <Box mt={ 2 }>
              <Placeholder>
                <>
                  <Box
                    component="p"
                    mb={ 2 }
                  >Ouch! Something went wrong</Box>

                  <Button
                    style="primary"
                    // eslint-disable-next-line @typescript-eslint/no-misused-promises
                    onClick={ () => fetchData() }
                  >Try again</Button>
                </>
              </Placeholder>
            </Box>
          ) }
        </>
      ) }
    </>
  );
};
