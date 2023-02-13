import { useState, useMemo, useEffect } from "react";
import { useContextSelector } from "use-context-selector";
import { FormikProps, useFormik } from "formik";
import classnames from "classnames";
import { Box } from "@mui/system";
import * as yup from "yup";
import { Trans } from "@lingui/macro";

import {
  Icon,
  TimeStatus,
  Input,
  Button,
  Tooltip,
  Markdown,
} from "@components";
import { HelperService, LoggerService } from "@services";
import { AppContext } from "@context";
import {
  ETaskStatus,
  ILoyaltyTask,
  ILoyaltyTaskPoints,
  ITaskTrackingData,
} from "@models";
import { loyaltyService } from "@api";

import st from "../tasks.module.css";

interface FormFields {
  description: string;
  email: string;
}

type Props = {
  data: any;
  type: "primary" | "sequence";
  localTasksData: ILoyaltyTask[];
  localPoints: ILoyaltyTaskPoints;
  projectSoonStatus: boolean;
  projectExpiredStatus: any;
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>;
  setLocalPoints: React.Dispatch<React.SetStateAction<ILoyaltyTaskPoints>>;
  getScores: () => Promise<void>;
  trackIsDone: (data: ITaskTrackingData) => void;
};

const icons = {
  active: "loyalty-suggestion",
  done: "loyalty-done",
  expired: "loyalty-ended",
};

//suggestion
// {
//   "title": "Suggestion task",
//   "description": "Sunc ultricies dictum orci, sit amet scelerisque odio inter?",
//   "points": 10,
//   "startAt": "2022-07-05T10:44:21.693Z",
//   "endAt": "2022-12-15T10:40:21.693Z",
//   "type": "suggestion"
// }

export const SuggestionsTask = ({
  data,
  type,
  localTasksData,
  localPoints,
  projectSoonStatus,
  projectExpiredStatus,
  setLocalTasksData,
  setLocalPoints,
  getScores,
  trackIsDone,
}: Props) => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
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

        item.status = ETaskStatus.DONE;
        item.body = {
          ...item.body,
          completedAt: suggestionData.success.body.completedAt,
          suggestionDescription: suggestionData.success.body.description,
          email: suggestionData.success.body.email,
        };

        setLocalTasksData([...localTasksData, item]);

        setLocalPoints({
          total: localPoints.total,
          available: localPoints.available,
          earned: localPoints.earned + item.points,
        });

        formik.resetForm();
        setIsDone(true);
        getScores();

        trackIsDone({
          taskName: data.title,
          taskPoints: data.points,
          questPointsSum: localPoints.earned,
        });
      }
    } catch (error) {
      LoggerService.error("Error during referral task response", error);
    } finally {
      setIsLoaded(true);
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
        "The email you've entered is invalid",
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

    return ETaskStatus.ACTIVE;
  }, [isDone, isExpired]);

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

  const handleTaskExpired = () => {
    const index = localTasksData.findIndex(
      (task: ILoyaltyTask) => task.id === data.id,
    );
    const item: ILoyaltyTask = localTasksData.splice(index, 1)[0];
    item.status = ETaskStatus.EXPIRED;

    setLocalTasksData([...localTasksData, item]);

    setLocalPoints({
      total: localPoints.total - item.points,
      available: localPoints.available,
      earned: localPoints.earned,
    });

    setIsExpired(true);
  };

  useEffect(() => {
    setIsDone(data.status === ETaskStatus.DONE);
    setIsExpired(
      data.status === ETaskStatus.EXPIRED || projectExpiredStatus.status,
    );
  }, [data]);

  return (
    <Tooltip value={tooltipStatus} placement="top" followCursor>
      <section
        className={classnames(st.wrapper, st["wrapper-suggestion"], {
          [st.blocked]: tooltipStatus !== "",
          [st.done]: status !== ETaskStatus.ACTIVE,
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
                      pnt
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
                  pnt
                </Box>
              )}
            </Box>
          </div>
        </Box>

        <section className={classnames(st.content, "c-font-color")}>
          <p className="c-font-24-29 c-fw-500">{data.title}</p>

          {data.body.description && (
            <Markdown>{HelperService.parseMd(data.body.description)}</Markdown>
          )}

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
                  placeholder="Your answer"
                  name="description"
                  styles="secondary"
                  value={formik.values.description}
                  error={
                    formik.touched.description &&
                    Boolean(formik.errors.description)
                  }
                  errortext={formik.errors.description}
                  onChange={e => {
                    formik.setTouched({ ...formik.touched, description: true });
                    formik.handleChange(e);
                  }}
                />
              </Box>

              <Box mb={1}>
                <Input
                  className="c-full-width"
                  placeholder="Your email"
                  name="email"
                  styles="secondary"
                  value={formik.values.email}
                  error={formik.touched.email && Boolean(formik.errors.email)}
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
                  Answer:{" "}
                  {status === ETaskStatus.EXPIRED
                    ? "-"
                    : data.body.suggestionDescription}
                </p>
              )}

              {(data.body.email || status === ETaskStatus.EXPIRED) && (
                <p className="c-font-14-18 c-fw-700 c-font-color">
                  Email:{" "}
                  {status === ETaskStatus.EXPIRED ? "-" : data.body.email}
                </p>
              )}
            </>
          )}
        </section>
      </section>
    </Tooltip>
  );
};

SuggestionsTask.defaultProps = {
  type: "primary",
} as Partial<Props>;
