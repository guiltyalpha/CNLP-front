import { useEffect, useState, useMemo, useRef } from "react";
import { TransactionRequest } from "@ethersproject/abstract-provider/src.ts";
import { providers as etherProvider, utils, Contract } from "ethers";
import { useAccount, useNetwork, useDisconnect } from "wagmi";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import {
  IButtonType,
  IProjectSale,
  ISaleData,
  IWalletTokenData,
  IProject,
} from "@models";
import { AppContext } from "@context";
import { Button, Image } from "@components";
import { projectService } from "@api";
import { LoggerService, HelperService } from "@services";

import { Calculator } from "../calculator";

import st from "./sticky-menu.module.css";

const SUBMIT_BUTTON_NAMES = {
  SWITCH_NETWORK: "Switch Network",
  CONNECT_WALLET: "Connect Wallet",
  BUY_NOW: "Buy Now",
  APPROVE: "Approve",
  APPLY_NOW: "Apply Now",
  SUCCESS: "Success",
  APPLIED: "Applied",
  NOT_WHITELISTED: "Wallet is not whitelisted",
  REJECTED: "Rejected",
  FAILED: "Failed",
};

const buttonStyle: { [key: string]: IButtonType } = {
  [SUBMIT_BUTTON_NAMES.APPLIED]: "checked-disabled",
  [SUBMIT_BUTTON_NAMES.SUCCESS]: "checked",
  [SUBMIT_BUTTON_NAMES.REJECTED]: "error",
  [SUBMIT_BUTTON_NAMES.FAILED]: "error",
};

const REVERTED_TRANSACTION_CODE = 0;
const MAX_SOLD_OUT_PROGRESS_VALUE = 99.995;
const EXCEEDING_ALLOCATION_ERROR_REASON =
  "You're exceeding total remaining allocation";

type Props = {
  isUserApplied: boolean;
  isPreWhitelist: boolean;
  isWhitelist: boolean;
  isPostWhitelist: boolean;
  isSale: boolean;
  isSaleEnded: boolean;
  isSubscribeAbsent: boolean;
  saleData: ISaleData;
  isLoading: boolean;

  project: IProject;
  sale: IProjectSale;
  projectContract: Contract | null;
  image?: boolean;
  sticky?: boolean;
  projectLinkTitle: string;
  tokenInfo: IWalletTokenData;
  approveLoading: boolean;
  approveToken: () => void;
  connectWallet: () => void;
  switchNetwork: () => void;
};

export const StickyMenu = ({
  isUserApplied,
  isPreWhitelist,
  isWhitelist,
  isPostWhitelist,
  isSale,
  isSaleEnded,
  isSubscribeAbsent,
  saleData,
  isLoading,

  project,
  sale,
  projectContract,
  image,
  sticky,
  projectLinkTitle,
  tokenInfo,
  approveLoading,
  approveToken,
  connectWallet,
  switchNetwork,
}: Props) => {
  const componentMounted = useRef(true);

  const { address, connector } = useAccount();
  const { disconnectAsync } = useDisconnect();

  const { chain } = useNetwork();

  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );
  const isWalletConnectLoading = useContextSelector(
    AppContext,
    state => state.isWalletConnectLoading,
  );

  const [loading, setLoading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [isRejected, setIsRejected] = useState<boolean>(false);
  const [isFailed, setIsFailed] = useState<boolean>(false);

  const [isStickyMenuInvalid, setIsStickyMenuInvalid] =
    useState<boolean>(false);
  const [exceedingAllocation, setExceedingAllocation] =
    useState<boolean>(false);
  const [totalAllocation, setTotalAllocation] = useState<number>(0);
  const [availableAllocation, setAvailableAllocation] = useState<number>(0);
  const [currencyInputValue, setCurrencyInputValue] = useState<string>("");
  const [tokenInputValue, setTokenInputValue] = useState<string>("");

  const hardcap = useMemo(
    () => `${HelperService.addNumberSeparator(sale.hardCap)}`,
    [sale],
  );
  const goal = useMemo(
    () => `${hardcap} ${project.isNFT ? "NFT" : project.projectCurrency}`,
    [hardcap, project],
  );
  const balanceFontSizeClass = useMemo(
    () => (goal.length < 13 ? "c-font-32-42" : "c-font-16-22"),
    [goal],
  );

  const ifDifferentNetwork = useMemo(() => {
    if (!chain) {
      return true;
    }

    // console.log("network.chainId: ", network.chainId);
    // console.log("project.chainId: ", project.chainId);

    return project.chainId !== chain.id;
  }, [chain, project]);

  const showAllocation = useMemo(() => {
    return (
      availableAllocation >= 0 &&
      tokenInfo.isTokenApproved &&
      totalAllocation !== sale.hardCap
    );
  }, [availableAllocation, tokenInfo, totalAllocation, sale]);

  const buttonName = useMemo(() => {
    if (isSuccess) {
      return SUBMIT_BUTTON_NAMES.SUCCESS;
    }

    if (isRejected) {
      return SUBMIT_BUTTON_NAMES.REJECTED;
    }

    if (isFailed) {
      return SUBMIT_BUTTON_NAMES.FAILED;
    }

    if (isPreWhitelist) {
      return SUBMIT_BUTTON_NAMES.APPLY_NOW;
    }

    if (isWhitelist && isUserApplied) {
      if (isWalletConnected) {
        return SUBMIT_BUTTON_NAMES.APPLIED;
      } else {
        return SUBMIT_BUTTON_NAMES.APPLY_NOW;
      }
    }

    if (isWhitelist && !isUserApplied) {
      return SUBMIT_BUTTON_NAMES.APPLY_NOW;
    }

    if (isPostWhitelist && isUserApplied) {
      if (isWalletConnected) {
        if (ifDifferentNetwork) {
          return SUBMIT_BUTTON_NAMES.SWITCH_NETWORK;
        } else {
          return SUBMIT_BUTTON_NAMES.BUY_NOW;
        }
      } else {
        return SUBMIT_BUTTON_NAMES.CONNECT_WALLET;
      }
    }

    if (isPostWhitelist) {
      if (isWalletConnected) {
        if (ifDifferentNetwork) {
          return SUBMIT_BUTTON_NAMES.SWITCH_NETWORK;
        } else {
          return SUBMIT_BUTTON_NAMES.NOT_WHITELISTED;
        }
      } else {
        return SUBMIT_BUTTON_NAMES.CONNECT_WALLET;
      }
    }

    if (isSale) {
      if (
        !tokenInfo.isTokenApproved &&
        tokenInfo.status === "fulfilled" &&
        isWalletConnected
      ) {
        return `${SUBMIT_BUTTON_NAMES.APPROVE} ${project.projectCurrency}`;
      }

      if (isSubscribeAbsent || isUserApplied) {
        if (isWalletConnected) {
          if (ifDifferentNetwork) {
            return SUBMIT_BUTTON_NAMES.SWITCH_NETWORK;
          } else {
            return SUBMIT_BUTTON_NAMES.BUY_NOW;
          }
        } else {
          return SUBMIT_BUTTON_NAMES.CONNECT_WALLET;
        }
      }

      if (!isUserApplied) {
        if (isWalletConnected) {
          if (ifDifferentNetwork) {
            return SUBMIT_BUTTON_NAMES.SWITCH_NETWORK;
          } else {
            return SUBMIT_BUTTON_NAMES.NOT_WHITELISTED;
          }
        } else {
          return SUBMIT_BUTTON_NAMES.CONNECT_WALLET;
        }
      } else {
        if (isWalletConnected) {
          if (ifDifferentNetwork) {
            return SUBMIT_BUTTON_NAMES.SWITCH_NETWORK;
          } else {
            return SUBMIT_BUTTON_NAMES.BUY_NOW;
          }
        } else {
          return SUBMIT_BUTTON_NAMES.CONNECT_WALLET;
        }
      }
    }

    return "...";
  }, [
    address,
    ifDifferentNetwork,
    isWalletConnectLoading,
    isSuccess,
    isRejected,
    isFailed,
    tokenInfo,

    isUserApplied,
    isPreWhitelist,
    isWhitelist,
    isPostWhitelist,
    isSale,
    isSubscribeAbsent,
  ]);

  const isButtonLoading = useMemo(() => {
    // console.log("connectIsLoading: ", connectIsLoading);
    if (isLoading) {
      return true;
    }

    // console.log("tokenInfo.status: ", tokenInfo.status);
    if (tokenInfo.status === "pending") {
      return true;
    }

    // console.log("approveLoading: ", approveLoading);
    if (approveLoading) {
      return true;
    }

    if (loading) {
      return true;
    }

    return false;
  }, [isLoading, isWalletConnectLoading, loading, tokenInfo, approveLoading]);

  const isButtonDisabled = useMemo(() => {
    if (isButtonLoading) {
      return true;
    }

    if (
      buttonName === SUBMIT_BUTTON_NAMES.FAILED ||
      buttonName === SUBMIT_BUTTON_NAMES.SUCCESS ||
      buttonName === SUBMIT_BUTTON_NAMES.REJECTED ||
      buttonName ===
        `${SUBMIT_BUTTON_NAMES.APPROVE} ${project.projectCurrency}` ||
      buttonName === SUBMIT_BUTTON_NAMES.CONNECT_WALLET ||
      buttonName === SUBMIT_BUTTON_NAMES.SWITCH_NETWORK
    ) {
      return false;
    }

    if (buttonName === SUBMIT_BUTTON_NAMES.APPLY_NOW) {
      if (isPreWhitelist) {
        return true;
      }

      if (isWhitelist) {
        return false;
      }
    }

    if (buttonName === SUBMIT_BUTTON_NAMES.APPLIED) {
      if (isWhitelist && isUserApplied) {
        return true;
      }
    }

    if (buttonName === SUBMIT_BUTTON_NAMES.NOT_WHITELISTED) {
      if (isPostWhitelist) {
        return true;
      }

      if (isSale) {
        return true;
      }
    }

    if (buttonName === SUBMIT_BUTTON_NAMES.BUY_NOW) {
      if (isPostWhitelist) {
        return true;
      }

      if (isSale) {
        if (isSubscribeAbsent || isUserApplied) {
          if (isStickyMenuInvalid) {
            return true;
          }

          if (!tokenInputValue || tokenInputValue === "0") {
            return true;
          }

          if (!currencyInputValue || currencyInputValue === "0") {
            return true;
          }

          return false;
        }
      }
    }

    return true;
  }, [
    isButtonLoading,
    buttonName,
    isUserApplied,
    isPreWhitelist,
    isWhitelist,
    isPostWhitelist,
    isSale,
    isSubscribeAbsent,

    tokenInputValue,
    currencyInputValue,
    isStickyMenuInvalid,
    availableAllocation,
  ]);

  const showCalculator = useMemo(() => {
    if (
      buttonName === SUBMIT_BUTTON_NAMES.CONNECT_WALLET ||
      buttonName === SUBMIT_BUTTON_NAMES.SWITCH_NETWORK ||
      buttonName === SUBMIT_BUTTON_NAMES.NOT_WHITELISTED ||
      buttonName === SUBMIT_BUTTON_NAMES.APPLY_NOW ||
      buttonName === SUBMIT_BUTTON_NAMES.APPLIED ||
      buttonName ===
        `${SUBMIT_BUTTON_NAMES.APPROVE} ${project.projectCurrency}` ||
      buttonName === "..."
    ) {
      return false;
    }

    if (progress === 100) {
      return false;
    }

    if (isPreWhitelist) {
      return false;
    }

    if (isWhitelist) {
      return false;
    }

    if (isPostWhitelist) {
      return false;
    }

    if (isSale) {
      if (isUserApplied || isSubscribeAbsent) {
        return true;
      } else {
        return false;
      }
    }

    if (isSaleEnded) {
      return false;
    }

    return true;
  }, [
    buttonName,
    progress,
    isUserApplied,
    isPreWhitelist,
    isWhitelist,
    isPostWhitelist,
    isSale,
    isSaleEnded,
    project,
  ]);

  const handleButtonClick = async () => {
    if (buttonName === SUBMIT_BUTTON_NAMES.CONNECT_WALLET) {
      if (address) {
        await disconnectAsync();
      }

      connectWallet();

      return;
    }

    if (buttonName === SUBMIT_BUTTON_NAMES.SWITCH_NETWORK) {
      switchNetwork();

      return;
    }

    if (buttonName === SUBMIT_BUTTON_NAMES.APPLY_NOW) {
      window.open(
        `/whitelisting/${projectLinkTitle}`,
        "_blank",
        "noopener,noreferrer",
      );

      if (address) {
        localStorage.setItem(HelperService.WALLET_CONNECTION_KEY, "true");
      } else {
        localStorage.removeItem(HelperService.WALLET_CONNECTION_KEY);
      }

      return;
    }

    if (
      buttonName ===
        `${SUBMIT_BUTTON_NAMES.APPROVE} ${project.projectCurrency}` &&
      !tokenInfo.isTokenApproved
    ) {
      approveToken();

      return;
    }

    if (
      buttonName === SUBMIT_BUTTON_NAMES.BUY_NOW &&
      tokenInfo.isTokenApproved
    ) {
      await onTransactionSend();

      return;
    }
  };

  const getProgressStatus = (fulfilled: number): number => {
    let state;

    if (sale.hardCap) {
      state = (fulfilled / sale.hardCap) * 100;
    }

    if (!project || !sale.hardCap || !state) {
      return 0;
    }

    return state > MAX_SOLD_OUT_PROGRESS_VALUE ? 100 : state;
  };

  const refreshTotalAllocation = async (
    smartContract: Contract,
    saleId: number,
    currencyDecimals: number,
    cb?: (ff: number) => void,
  ) => {
    // console.log('refreshTotalAllocation start');
    // console.log(smartContract);

    try {
      const data = await smartContract.getTokenSaleInfo(saleId.toString());
      // console.log("refreshTotalAllocation data: ", data);

      const fulfilledAllocationNumber = utils.formatUnits(
        data.fulfilledAllocation,
        currencyDecimals,
      );
      const fulfilledAllocation = HelperService.toNumber(
        fulfilledAllocationNumber,
      );
      const fulfilled = project.isNFT
        ? fulfilledAllocation
        : fulfilledAllocation * sale.pricePerToken;

      // console.log("fulfilled", fulfilled);

      setTotalAllocation(fulfilled);
      setProgress(getProgressStatus(fulfilled));

      if (typeof cb === "function") {
        cb(fulfilled);
      }

      // console.log('refreshTotalAllocation end');
    } catch (error) {
      LoggerService.error("Failed refreshTotalAllocation", error);
    }
  };

  const refreshAccountAvailableAllocation = async () => {
    // console.log('refreshAccountAvailableAllocation start');
    if (!address) {
      return;
    }

    try {
      if (projectContract) {
        const data = await projectContract.getTokenSaleParticipantInfo(
          sale.id.toString(),
          address,
        );

        const boughtAllocationNumber = utils.formatUnits(
          data.boughtAllocation,
          sale.precision,
        );
        const boughtAllocation = HelperService.toNumber(boughtAllocationNumber);
        const bought = project.isNFT
          ? boughtAllocation
          : boughtAllocation * sale.pricePerToken;

        if (componentMounted.current) {
          setAvailableAllocation(+sale.maxAllocation - bought);
        }
        // console.log("refreshAccountAvailableAllocation end");
      }
    } catch (error) {
      LoggerService.error("Failed refreshAccountAvailableAllocation", error);
    }
  };

  const onTransactionSend = async () => {
    if (!address) {
      return;
    }

    if (
      (isSale && (!tokenInputValue || tokenInputValue === "0")) ||
      !currencyInputValue ||
      currencyInputValue === "0"
    ) {
      return;
    }

    setLoading(true);
    const value = tokenInputValue.replace(",", "");

    const proxy = await connector?.getProvider();
    // console.log("proxe: ", proxy);

    const provider = new etherProvider.Web3Provider(proxy);

    try {
      const { data: signatureData } =
        await projectService.postProjectSignatureData(sale.id, {
          wallet: address,
          amount: parseFloat(value) || 0,
        });
      // console.log("signatureData:", signatureData);

      const feeData = await provider.getFeeData();
      // console.log("feeData:", feeData);

      const nonce = await provider.getTransactionCount(address, "latest");
      // console.log("nonce:", nonce);

      const signer = provider.getSigner(address);

      const tx: TransactionRequest = {
        data: signatureData.transactionData,
        from: address,
        to: project.projectAddress,
        value: project.projectCurrency ? 0 : utils.parseUnits(value, 18),
        // @ts-ignore
        gasPrice: feeData.gasPrice,
        nonce,
      };

      if (project.isNFT) {
        tx.gasLimit = signatureData.gasLimit;
      }

      const transaction = await signer.sendTransaction(tx);
      // console.log("transaction:", transaction);

      const state = await provider.waitForTransaction(transaction.hash);
      // console.log("state:", state);

      if (state.status === REVERTED_TRANSACTION_CODE) {
        const completedTransaction = await provider.getTransaction(
          transaction.hash,
        );
        // @ts-ignore
        const code = await networkProvider.call(
          completedTransaction,
          completedTransaction.blockNumber,
        );
        const reason = HelperService.hex_to_ascii(code.substring(138));

        requestFailed(reason);
      } else {
        await refreshAccountAvailableAllocation();

        if (projectContract) {
          await refreshTotalAllocation(
            projectContract,
            sale.id,
            sale.precision,
            fulfilledAllocation => {
              projectService
                .postProjectFulfilledAllocationData(
                  sale.id,
                  fulfilledAllocation,
                  signatureData.transactionToken,
                )
                .catch(e => {
                  LoggerService.error("Error during saving data", e);
                });
            },
          );
        }

        if (componentMounted.current) {
          setLoading(false);

          setIsSuccess(true);
        }

        setTimeout(() => {
          if (componentMounted.current) {
            setTokenInputValue("");
            setCurrencyInputValue("");

            setIsSuccess(false);
          }
        }, 2000);
      }
    } catch (error) {
      requestFailed(error);
    }
  };

  const requestFailed = (error?: any) => {
    const userRejectedCode = "ACTION_REJECTED";
    setLoading(false);

    if (error?.code === userRejectedCode) {
      setIsRejected(true);
    } else {
      setIsFailed(true);
    }

    if (
      typeof error === "string" &&
      error.includes(EXCEEDING_ALLOCATION_ERROR_REASON)
    ) {
      setExceedingAllocation(true);
    }

    setTimeout(() => {
      setIsRejected(false);
      setIsFailed(false);

      setExceedingAllocation(false);
    }, 2000);
  };

  useEffect(() => {
    if (!chain || !isSale) {
      return;
    }

    let intervalId: ReturnType<typeof setInterval>;
    // console.log("whitelistingPeriodEnd", isWhitelisted);
    // console.log("availableAllocation", availableAllocation);

    // console.log("projectContract:", projectContract);
    // console.log("newNetwork:", newNetwork);
    // console.log("newNetwork.chainId === project.chainId:", network.chainId, project.chainId);
    // console.log("isSale:", isSale);
    // console.log("buttonName:", buttonName);

    if (
      projectContract &&
      chain.id === project.chainId &&
      buttonName !== "..."
    ) {
      refreshAccountAvailableAllocation();
      refreshTotalAllocation(projectContract, sale.id, sale.precision);

      intervalId = HelperService.setIntervalTimer(6000, () =>
        refreshTotalAllocation(projectContract, sale.id, sale.precision),
      );
    }

    return () => {
      if (intervalId) {
        HelperService.clearIntervalTimer(intervalId);
      }
    };
  }, [chain, projectContract]);

  useEffect(() => {
    setTotalAllocation(sale.fulfilledAllocation);

    if (isSale) {
      setProgress(getProgressStatus(sale.fulfilledAllocation));
    }

    return () => {
      componentMounted.current = false;
    };
  }, []);

  return (
    <div className={classnames({ [st.sticky]: sticky }, st.wrapper)}>
      {image && (
        <div className={st.avatar}>
          <Image src={sale.headImage} alt="avatar" />
        </div>
      )}

      <div className={classnames({ [st.sticky]: sticky }, st.content)}>
        <p className={classnames(st.goal, balanceFontSizeClass, "c-fw-500")}>
          {goal}
        </p>

        <Box className={st.info} mt={2}>
          <Box className={st["info-item"]} mb={0.5}>
            <span className="c-font-14-19 c-font-color-2">Sale date:</span>

            <div className={st["info-decor"]} />

            {saleData && saleData.startSale && saleData.endSale ? (
              <>
                {saleData.isTheSameDate ? (
                  <p className="c-font-14-19 c-font-color c-nowrap c-text-right">
                    {saleData.startSale} - {saleData.endSale}
                  </p>
                ) : (
                  <div className="c-font-14-19 c-font-color c-nowrap c-text-right">
                    <p>{saleData.startSale}</p>

                    <p>{saleData.endSale}</p>
                  </div>
                )}
              </>
            ) : (
              <div className="c-font-14-19 c-font-color c-nowrap c-text-right">
                TBA
              </div>
            )}
          </Box>

          <Box className={st["info-item"]} mb={0.5}>
            <p className="c-font-14-19 c-font-color-2">Price:</p>

            <div className={st["info-decor"]} />

            <p className="c-font-14-19 c-font-color c-nowrap c-text-right">
              {!!sale.pricePerToken &&
                `1 ${
                  project.isNFT ? "NFT" : project.tokenSymbol
                } = ${HelperService.addNumberSeparator(sale.pricePerToken)} ${
                  project.projectCurrency
                }`}
              {!sale.pricePerToken && "TBA"}
            </p>
          </Box>

          {!sale.hideAllocation && (
            <>
              <Box className={st["info-item"]} mb={0.5}>
                <p className="c-font-14-19 c-font-color-2">
                  <Trans>Min/Max allocation:</Trans>
                </p>

                <div className={st["info-decor"]} />

                <p className="c-font-14-19 c-font-color c-nowrap c-text-right">
                  {`${HelperService.addNumberSeparator(
                    sale.minAllocation,
                  )} / ${HelperService.addNumberSeparator(
                    sale.maxAllocation,
                  )}`}{" "}
                  {project.isNFT ? "NFT" : project.projectCurrency}
                </p>
              </Box>

              {showAllocation && (
                <Box className={st["info-item"]} mb={0.5}>
                  <p className="c-font-14-19 c-font-color-2">
                    <Trans>Available allocation:</Trans>
                  </p>

                  <div className={st["info-decor"]} />

                  <p className="c-font-14-19 c-font-color c-nowrap c-text-right">
                    {HelperService.addNumberSeparator(
                      Math.round(availableAllocation),
                    )}{" "}
                    {project.isNFT ? "NFT" : project.projectCurrency}
                  </p>
                </Box>
              )}
            </>
          )}

          {!sale.hideProgress && (
            <Box className={st["info-item"]} mt={1.5}>
              <p className="c-font-14-20">
                <span className="c-font-color-3">
                  {progress === 100
                    ? HelperService.addNumberSeparator(sale.hardCap)
                    : HelperService.addNumberSeparator(
                        Math.floor(totalAllocation * 1000) / 1000,
                      )}
                </span>

                <Box component="span" className="c-font-color-2" ml={0.5}>
                  / {hardcap} {project.isNFT ? "NFT" : project.projectCurrency}
                </Box>
              </p>

              <p className="c-font-14-20 c-font-color-3">
                {progress.toFixed(2)}%
              </p>
            </Box>
          )}

          {!sale.hideProgress && (
            <Box className={st["progress-bar"]} mt={0.5} mb={2}>
              <div
                className={st.progress}
                style={{ width: `${progress.toFixed(2)}%` }}
              />
            </Box>
          )}

          {showCalculator && (
            <Calculator
              project={project}
              sale={sale}
              availableAllocation={availableAllocation}
              totalAllocation={totalAllocation}
              tokenInputValue={tokenInputValue}
              currencyInputValue={currencyInputValue}
              tokenInfo={tokenInfo}
              setIsStickyMenuInvalid={setIsStickyMenuInvalid}
              setTokenInputValue={setTokenInputValue}
              setCurrencyInputValue={setCurrencyInputValue}
            />
          )}

          {isSaleEnded && (
            <div className={classnames(st["label-wrapper"])}>
              <p className={st.label}>
                <span className="c-font-color c-fw-500">SALE ENDED!</span>
              </p>
            </div>
          )}

          {progress === 100 && !exceedingAllocation && !isSaleEnded && (
            <div className={classnames(st["label-wrapper"])}>
              <p className={st.label}>
                <span className="c-font-color c-fw-500">SOLD OUT!</span>
              </p>
            </div>
          )}

          {progress < 100 && !exceedingAllocation && !isSaleEnded && (
            <Box mt={"auto"}>
              {buttonName !== "..." && (
                <Button
                  className="c-full-width"
                  style={buttonStyle[buttonName] || "primary"}
                  loading={isButtonLoading}
                  disabled={isButtonDisabled}
                  onClick={handleButtonClick}
                >
                  {buttonName}
                </Button>
              )}

              {exceedingAllocation && (
                <Box
                  className="c-font-14-20 c-text-center c-text-error"
                  mt={0.5}
                >
                  <Trans>Goal of pre-sale has been reached</Trans>
                </Box>
              )}
            </Box>
          )}
        </Box>
      </div>
    </div>
  );
};

StickyMenu.defaultProps = {
  image: true,
  sticky: false,
} as Partial<Props>;
