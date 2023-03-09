import { useState, useMemo, useEffect } from "react";
import { useContextSelector } from "use-context-selector";
import { FormikProps, useFormik } from "formik";
import classnames from "classnames";
import { Box } from "@mui/system";
import * as yup from "yup";
import { CircularProgress } from "@mui/material";
import { t, Trans } from "@lingui/macro";

import {
  Icon,
  TimeStatus,
  Input,
  Button,
  Tooltip,
  Markdown,
  ProgressBar,
} from "@components";
import { HelperService, LoggerService } from "@services";
import { AppContext } from "@context";
import { ETaskStatus, ILoyaltyTask, ILoyaltyMultipleSuggestion } from "@models";
import { loyaltyService } from "@api";

import st from "../tasks.module.css";

interface FormFields {
  description: string;
  email: string;
}

type Props = {
  data: ILoyaltyTask;
  type: "primary" | "sequence";
  localTasksData: ILoyaltyTask[];
  localPoints: number;
  projectSoonStatus: boolean;
  projectExpiredStatus: any;
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>;
  setLocalPoints: React.Dispatch<React.SetStateAction<number>>;
  getScores: () => Promise<void>;
};

const icons = {
  active: "loyalty-suggestion",
  done: "loyalty-done",
  "pre-done": "loyalty-done",
  expired: "loyalty-ended",
};

//multipleSuggestion
// {
//   "title": "Multiple Suggestion Task",
//   "description": "Sunc ultricies dictum orci, sit amet scelerisque odio inter?",
//   "points": 50,
//   "startAt": "2022-07-05T10:44:21.693Z",
//   "endAt": "2022-12-15T10:40:21.693Z",
//   "type": "multipleSuggestion",
//   "attempts": 5,
//   "pointsPerConfirmed": "20"
// }

export const SuggestionsMultipleTask = ({
  data,
  type,
  localTasksData,
  localPoints,
  projectSoonStatus,
  projectExpiredStatus,
  setLocalTasksData,
  setLocalPoints,
  getScores,
}: Props) => {
  const [suggestions, setSuggestions] = useState<ILoyaltyMultipleSuggestion[]>(
    [],
  );
  const [activeSuggesion, setActiveSuggesion] = useState<number>(0);
  const [attempts, setAttempts] = useState<number>(0);
  const [doneAttempts, setDoneAttempts] = useState<number>(0);

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [doneMessage, setDoneMessage] = useState<boolean>(false);
  const [isExpired, setIsExpired] = useState<boolean>(false);
  const [isDone, setIsDone] = useState<boolean>(false);

  const tooltipStatus = useMemo(() => {
    if (!accountInfo?.connected) {
      return "Log in or sign up to start the task";
    }

    if (projectSoonStatus) {
      return "The project hasn't started yet";
    }

    return "";
  }, [accountInfo, projectSoonStatus]);

  const showTimer = useMemo(() => {
    if (data.status === ETaskStatus.DONE) {
      return false;
    }

    if (data.status === ETaskStatus.EXPIRED) {
      return false;
    }

    if (data.multipleStatus === ETaskStatus.DONE) {
      return false;
    }

    if (projectSoonStatus) {
      return true;
    }

    if (projectExpiredStatus.status) {
      return true;
    }

    if (data.startAt && data.endAt) {
      return true;
    }

    if (data.startAt === null && data.endAt === null && data.body.completedAt) {
      return true;
    }

    return false;
  }, [projectSoonStatus, projectExpiredStatus.status, data]);

  const sendForm = async () => {
    try {
      setIsLoaded(false);
      const { data: suggestionData } =
        await loyaltyService.postLoyaltyTaskCompleted(data.id, {
          description: formik.values.description,
          email: formik.values.email,
        });

      if (suggestionData.success.status) {
        const index = localTasksData.findIndex(
          (task: ILoyaltyTask) => task.id === data.id,
        );
        const item: ILoyaltyTask = localTasksData.splice(index, 1)[0];

        const status =
          suggestionData.success.body.suggestions.length ===
          suggestionData.success.body.attempts
            ? true
            : ETaskStatus.MULTIPLE_DONE;

        item.body = {
          ...item.body,
          suggestions: suggestionData.success.body.suggestions,
          status: suggestionData.success ? status : true,
        };

        if (
          suggestionData.success.body.suggestions.length ===
          suggestionData.success.body.attempts
        ) {
          setDoneMessage(true);
        }

        await new Promise(res => {
          setTimeout(() => {
            setLocalTasksData([...localTasksData, item]);

            setLocalPoints(localPoints + item.points);

            getScores();

            formik.resetForm();

            res(true);
          }, 1500);
        });
      }
    } catch (error) {
      LoggerService.error("Error during referral task response", error);
    } finally {
      setIsLoaded(true);
      setDoneMessage(false);
    }
  };

  const initialValues: FormFields = {
    description: "",
    email: "",
  };

  const validationSchema = yup.object({
    description: yup.string().trim().required("This field is required"),
    email: yup
      .string()
      .trim()
      .required("This field is required")
      .matches(
        // eslint-disable-next-line no-useless-escape
        /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
        t({
          id: "The email you've entered is invalid",
          message: "The email you've entered is invalid",
        }),
      ),
  });

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    validationSchema: validationSchema,
    onSubmit: sendForm,
  });

  const status: ETaskStatus = useMemo(() => {
    if (isDone) {
      return ETaskStatus.DONE;
    }

    if (isExpired) {
      return ETaskStatus.EXPIRED;
    }

    if (
      suggestions[activeSuggesion] &&
      (suggestions[activeSuggesion].status === ETaskStatus.CONFIRMED ||
        suggestions[activeSuggesion].status === ETaskStatus.REJECTED)
    ) {
      return ETaskStatus.PRE_DONE;
    }

    return ETaskStatus.ACTIVE;
  }, [isDone, isExpired, activeSuggesion]);

  const isDisabled = useMemo(() => {
    if (tooltipStatus !== "") {
      return true;
    }

    if (!formik.isValid) {
      return true;
    }

    if (formik.values.description === "") {
      return true;
    }

    if (formik.values.email === "") {
      return true;
    }

    if (!isLoaded) {
      return true;
    }

    return false;
  }, [formik, isLoaded, tooltipStatus]);

  const disableNextNav = useMemo(() => {
    if (suggestions.length === activeSuggesion) {
      return true;
    }

    if (
      data.multipleStatus === ETaskStatus.ACTIVE &&
      suggestions.length === activeSuggesion + 1 &&
      doneAttempts === attempts
    ) {
      return true;
    }

    if (
      data.multipleStatus === ETaskStatus.DONE &&
      suggestions.length === activeSuggesion + 1
    ) {
      return true;
    }

    return false;
  }, [suggestions, activeSuggesion, doneAttempts]);

  const handleTaskExpired = () => {
    const index = localTasksData.findIndex(
      (task: ILoyaltyTask) => task.id === data.id,
    );
    const item: ILoyaltyTask = localTasksData.splice(index, 1)[0];
    item.status = ETaskStatus.EXPIRED;

    setLocalTasksData([...localTasksData, item]);

    setIsExpired(true);
  };

  useEffect(() => {
    setIsDone(data["multipleStatus"] === ETaskStatus.DONE);
    setIsExpired(
      data.status === ETaskStatus.EXPIRED || projectExpiredStatus.status,
    );
  }, [data]);

  useEffect(() => {
    if (data.body.attempts) {
      const suggestions = data.body.suggestions || [];
      const doneSuggestions = suggestions.filter(
        (task: ILoyaltyMultipleSuggestion) =>
          task.status === ETaskStatus.CONFIRMED ||
          task.status === ETaskStatus.REJECTED,
      );

      const activeSuggesion = suggestions.filter(
        (task: ILoyaltyMultipleSuggestion) =>
          task.status === ETaskStatus.ON_REVIEW,
      );

      if (data.multipleStatus === ETaskStatus.DONE) {
        setSuggestions(doneSuggestions);
        setDoneAttempts(doneSuggestions.length);
        setActiveSuggesion(0);
      }

      if (data.multipleStatus === ETaskStatus.ACTIVE) {
        setSuggestions(activeSuggesion);
        setDoneAttempts(+activeSuggesion.length + +doneSuggestions.length);

        if (
          activeSuggesion.length ===
          data.body.attempts - doneSuggestions.length
        ) {
          setActiveSuggesion(activeSuggesion.length - 1);
        } else {
          setActiveSuggesion(activeSuggesion.length);
        }
      }

      setAttempts(data.body.attempts);
    }
  }, [data, localTasksData]);

  return (
    <Tooltip value={tooltipStatus} placement="top" followCursor>
      <section
        className={classnames(st.wrapper, st["wrapper-suggestion"], {
          [st.blocked]: tooltipStatus !== "",
          [st.done]:
            status !== ETaskStatus.ACTIVE && status !== ETaskStatus.PRE_DONE,
        })}
      >
        <Box className={classnames(st.left)}>
          <div>
            <div className={classnames(st.score, st["score-suggestion"])}>
              <div className={st["icon-wrapper"]}>
                <Icon name={icons[status]} size="24" />
              </div>

              <div>
                {status === ETaskStatus.ACTIVE && (
                  <Box
                    component="p"
                    className={classnames(
                      st.point,
                      "c-font-20-22 c-sm-font-24-29 c-fw-500 c-font-color",
                    )}
                    ml={1}
                  >
                    {HelperService.addNumberSeparator(data.points)}
                    <span className="c-font-14-16 c-fw-500 c-font-color">
                      <Trans>pnt</Trans>
                    </span>
                  </Box>
                )}

                {(status === ETaskStatus.DONE ||
                  status === ETaskStatus.EXPIRED) && (
                  <Box
                    className="c-font-20-22 c-sm-font-24-29 c-fw-500 c-font-color"
                    component="p"
                    ml={1}
                  >
                    {status === ETaskStatus.DONE ? "DONE!" : "EXPIRED"}
                  </Box>
                )}
              </div>
            </div>

            <Box mt={{ xs: 0, md: 1 }}>
              {showTimer && (
                <div className={st.timer}>
                  <TimeStatus
                    soonStatus={projectSoonStatus}
                    expiredStatus={projectExpiredStatus}
                    dateCompleted={data.body.completedAt}
                    dateStart={data.startAt}
                    dateEnd={data.endAt}
                    done={status === ETaskStatus.DONE}
                    color="var(--text-color-2)"
                    colorfull={true}
                    expiredDate={true}
                    format="MMMM dd"
                    onComplete={() => {
                      handleTaskExpired();
                    }}
                  />
                </div>
              )}

              {(status === ETaskStatus.DONE ||
                status === ETaskStatus.EXPIRED) && (
                <Box
                  className="c-font-12-14 c-sm-font-14-16 c-fw-500 c-font-color"
                  mt={1}
                  component="p"
                >
                  <Trans>Earned</Trans>{" "}
                  {status === ETaskStatus.DONE
                    ? HelperService.addNumberSeparator(data.points)
                    : 0}
                  <Trans>pnt</Trans>
                </Box>
              )}
            </Box>
          </div>

          <Box className={st["left-footer"]} mt={{ md: 1 }}>
            <Box className={st.progress} mb={{ md: 2 }}>
              <Box className="c-font-14-20 c-font-color" component="p" mb={1}>
                {doneAttempts}/{attempts} your inputs
              </Box>

              <ProgressBar
                score={doneAttempts}
                goal={attempts}
                height={2}
                backgroundColor={"#fff"}
              />
            </Box>

            {/* <Box
              className="c-font-14-20 c-font-color"
              component="p"
              mb={ 1 }
            >suggestions.lengt : { suggestions.length }</Box>

            <Box
              className="c-font-14-20 c-font-color"
              component="p"
              mb={ 1 }
            >activeSuggesion : { activeSuggesion }</Box>

            <Box
              className="c-font-14-20 c-font-color"
              component="p"
              mb={ 1 }
            >doneAttempts : { doneAttempts }</Box>

            <Box
              className="c-font-14-20 c-font-color"
              component="p"
              mb={ 1 }
            >attempts : { attempts }</Box> */}

            {suggestions.length >= 1 && (
              <Box
                className={st["buttons-section"]}
                mt={{ md: "auto" }}
                mb={{ xs: 1, md: 0 }}
              >
                <Button
                  className={st["button-arrow"]}
                  style="task"
                  size="task"
                  loading={!isLoaded}
                  disabled={activeSuggesion === 0}
                  onClick={() => setActiveSuggesion(activeSuggesion - 1)}
                >
                  <Icon
                    size="16"
                    name="arrow-straight"
                    style={{ transform: "rotate(-90deg)" }}
                  />
                </Button>

                <Button
                  className={st["button-arrow"]}
                  style="task"
                  size="task"
                  loading={!isLoaded}
                  disabled={disableNextNav}
                  onClick={() => setActiveSuggesion(activeSuggesion + 1)}
                >
                  <Icon
                    size="16"
                    name="arrow-straight"
                    style={{ transform: "rotate(90deg)" }}
                  />
                </Button>
              </Box>
            )}
          </Box>
        </Box>

        <section className={classnames(st.content, "c-font-color")}>
          {suggestions[activeSuggesion] && (
            <Box className={st.status} mb={0.5}>
              <li
                className={classnames(st["score-suggestion"], "c-font-12-12")}
              >
                Send
              </li>
              <li
                className={classnames(
                  {
                    [st["score-suggestion"]]:
                      suggestions[activeSuggesion].status ===
                        ETaskStatus.CONFIRMED ||
                      suggestions[activeSuggesion].status ===
                        ETaskStatus.REJECTED,
                  },
                  "c-font-12-12",
                )}
              >
                - In Review
              </li>
              {suggestions[activeSuggesion].status !==
                ETaskStatus.ON_REVIEW && (
                <li
                  className={classnames(
                    {
                      [st["score-suggestion"]]:
                        suggestions[activeSuggesion].status ===
                        ETaskStatus.CONFIRMED,
                      [st["score-rejected"]]:
                        suggestions[activeSuggesion].status ===
                        ETaskStatus.REJECTED,
                    },
                    "c-font-12-12",
                  )}
                >
                  -{" "}
                  {suggestions[activeSuggesion].status === ETaskStatus.CONFIRMED
                    ? "Approved"
                    : "Not Approved"}
                </li>
              )}
            </Box>
          )}

          <p className="c-font-24-29 c-fw-500">{data.title}</p>

          {data.body.description && (
            <Markdown>{HelperService.parseMd(data.body.description)}</Markdown>
          )}

          {!suggestions[activeSuggesion] ? (
            <>
              {status === ETaskStatus.ACTIVE ? (
                <Box
                  component="form"
                  className={st["form-vertical"]}
                  mt={1}
                  autoComplete="off"
                  onSubmit={(e: any) => {
                    e.preventDefault();
                    formik.handleSubmit();
                  }}
                >
                  <Box mb={1}>
                    <Input
                      className="c-full-width"
                      placeholder={t({
                        id: "Your answer",
                        message: "Your answer",
                      })}
                      name="description"
                      styles="secondary"
                      value={formik.values.description}
                      error={
                        formik.touched.description &&
                        Boolean(formik.errors.description)
                      }
                      errortext={formik.errors.description}
                      onChange={e => {
                        formik.setTouched({
                          ...formik.touched,
                          description: true,
                        });
                        formik.handleChange(e);
                      }}
                    />
                  </Box>

                  <Box mb={1}>
                    <Input
                      className="c-full-width"
                      placeholder={t({
                        id: "Your email",
                        message: "Your email",
                      })}
                      name="email"
                      styles="secondary"
                      value={formik.values.email}
                      error={
                        formik.touched.email && Boolean(formik.errors.email)
                      }
                      errortext={formik.errors.email}
                      onChange={e => {
                        formik.setTouched({ ...formik.touched, email: true });
                        formik.handleChange(e);
                      }}
                    />
                  </Box>

                  <Button
                    className={st.button}
                    style="task"
                    size="task"
                    type="submit"
                    loading={!isLoaded}
                    disabled={isDisabled}
                  >
                    <Trans>Send answer</Trans>
                  </Button>
                </Box>
              ) : (
                <>
                  {(data.body.suggestionDescription ||
                    status === ETaskStatus.EXPIRED) && (
                    <p className="c-font-14-18 c-fw-700 c-font-color">
                      <Trans>Answer</Trans>:{" "}
                      {status === ETaskStatus.EXPIRED
                        ? "-"
                        : data.body.suggestionDescription}
                    </p>
                  )}

                  {(data.body.email || status === ETaskStatus.EXPIRED) && (
                    <p className="c-font-14-18 c-fw-700 c-font-color">
                      Email: {status === "expired" ? "-" : data.body.email}
                    </p>
                  )}
                </>
              )}
            </>
          ) : (
            <Box mt={0.4}>
              {suggestions[activeSuggesion].description && (
                <p className="c-font-14-18 c-fw-700 c-font-color">
                  <Trans>Answer</Trans>:{" "}
                  {status === ETaskStatus.EXPIRED
                    ? "-"
                    : suggestions[activeSuggesion].description}
                </p>
              )}

              {suggestions[activeSuggesion].email && (
                <p className="c-font-14-18 c-fw-700 c-font-color">
                  Email:{" "}
                  {status === ETaskStatus.EXPIRED
                    ? "-"
                    : suggestions[activeSuggesion].email}
                </p>
              )}
            </Box>
          )}
        </section>

        {(!isLoaded || doneMessage) && (
          <section className={classnames(st.loader, st["score-suggestion"])}>
            <CircularProgress color="inherit" />

            <Box className="c-font-16-22 c-font-color" component="p" ml={1}>
              {doneMessage ? (
                <Trans>Congratulations, you’ve completed all inputs!</Trans>
              ) : (
                <>
                  <Trans>You sent</Trans> {doneAttempts + 1}{" "}
                  <Trans>input out of</Trans> {attempts}{" "}
                  <Trans>available</Trans>
                </>
              )}
            </Box>
          </section>
        )}
      </section>
    </Tooltip>
  );
};

SuggestionsMultipleTask.defaultProps = {
  type: "primary",
} as Partial<Props>;
