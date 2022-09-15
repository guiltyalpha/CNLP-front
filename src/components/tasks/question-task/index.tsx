import { useState, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/system";
import classnames from "classnames";
import { FormikProps, useFormik } from "formik";
import * as yup from "yup";

import { Icon, TimeStatus, Input, Button, Tooltip } from "@components";
import { HelperService, LoggerService } from "@services";
import { AppContext, ApiContext } from "@context";
import { TStatus } from "@models";

import st from "../tasks.module.css";

interface FormFields {
  answer: string
}

type Props = {
  data: any
}

const icons = {
  active: "loyalty-question",
  done: "loyalty-done",
  expired: "loyalty-ended",
};

// {
//   "title": "Daily quest",
//   "description": "Sunc ultricies dictum orci, sit amet scelerisque odio inter?",
//   "points": 500,
//   "startAt": "2022-07-05T10:44:21.693Z",
//   "endAt": "2022-09-15T10:40:21.693Z",
//   "type": "fullfiled",
//   "answers": ["1", "2", "5"]
// }

export const QuestionTask = ({
  data
}: Props) => {
  const postLoyaltyTaskCompleted = useContextSelector(ApiContext, state => state.postLoyaltyTaskCompleted);

  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [isExpired, setIsExpired] = useState<boolean>(data.status === "expired");
  const [isDone, setIsDone] = useState<boolean>(data.status === "done");
  const [isError, setError] = useState<boolean>(false);

  const sendForm = async (values: FormFields) => {
    if(!postLoyaltyTaskCompleted) {
      return;
    }

    try {
      setIsLoaded(false);
      const res = await postLoyaltyTaskCompleted(data.id, {});
      setIsDone(true);
    } catch (error) {
      LoggerService.error("Error during referral task response", error);
    } finally {
      setIsLoaded(true);
    }
  };

  const initialValues: FormFields = {
    answer: "",
  };

  const validationSchema = yup.object({
    answer: yup.string().trim().required("This field is required"),
  });

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    validationSchema: validationSchema,
    onSubmit: sendForm,
  });

  const status: TStatus = useMemo(() => {
    if(isDone) {
      return "done";
    }

    if(isExpired) {
      return "expired";
    }

    return "active";
  }, [data, isDone, isExpired]);

  const isDisabled = useMemo(() => {
    if(!isWalletConnected) {
      return true;
    }

    if(!formik.isValid) {
      return true;
    }

    return false;
  }, [isWalletConnected, !formik.isValid]);

  return (
    <Tooltip
      value={ !isWalletConnected ? "Login via Wallet to start task" : "" }
      placement="top"
      followCursor
    >
      <section className={ classnames(st.wrapper, st["wrapper-question"], { [st.blocked]: !isWalletConnected, [st.done]: status !== "active" }) }>
        <div className={ classnames( st.left ) }>
          <div className={ classnames( st.score, st["score-question"] ) }>
            <Icon
              name={ icons[status] }
              size="64"
            />

            <div>
              { status === "active" && (
                <p className={ classnames( st.point, "c-font-20-22 c-sm-font-24-29 c-fw-500 c-font-color") }>{ HelperService.addNumberSeparator(data.points) }<span className="c-font-14-16 c-fw-500 c-font-color">pnts</span></p>
              ) }

              { (status === "done" || status === "expired") && (
                <div className={ classnames( st.point) }>
                  <p className="c-font-20-22 c-sm-font-24-29 c-fw-500 c-font-color">{ status === "done" ? "DONE!" : "EXPIRED" }</p>
                  <p className="c-font-12-14 c-sm-font-14-16 c-fw-500 c-font-color">{ HelperService.addNumberSeparator(data.points) }</p>
                  <p className="c-font-12-14 c-sm-font-14-16 c-fw-500 c-font-color">pnts</p>
                </div>
              ) }
            </div>
          </div>
        </div>

        <section className={ st.content }>
          <p className="c-font-24-29 c-fw-500 c-font-color">{ data.title }</p>

          <p className="c-font-14-18 c-font-color">{ data.description }</p>

          { status === "active" && (
            <Box
              component="form"
              className={ st["form-gorizontal"] }
              mt={ 1 }
              autoComplete="off"
              onSubmit={ (e: any) => {
                e.preventDefault();
                formik.handleSubmit();
              } }
            >
              <Box mb={ { xs: 1, md: 0 } } mr={ { md: 1 } }>
                <Input
                  className="c-full-width"
                  placeholder="Your answer"
                  name="answer"
                  styles="secondary"
                  value={ formik.values.answer }
                  error={ (formik.touched.answer && Boolean(formik.errors.answer)) }
                  errortext={ formik.errors.answer }
                  onChange={ (e) => {
                    formik.setTouched({ ...formik.touched, answer: true });
                    formik.handleChange(e);
                  } }
                />
              </Box>

              <Button
                className={ st.button }
                style="task"
                size="task"
                type="submit"
                loading={ false }
                disabled={ isDisabled }
              >
                Send
              </Button>
            </Box>
          ) }

          { (status === "done" || status === "expired") && (
            <p className="c-font-14-18 c-fw-700 c-font-color">Answer: { data.body.answer }</p>
          ) }
        </section>

        <div className={ st.timer }>
          <TimeStatus
            dateStart={ data.startAt }
            dateEnd={ data.endAt }
            done={ status === "done" }
            color="var(--tasks-question-text-color)"
            colorfull={ true }
            onComplete={ () => {
              setIsExpired(true);
            } }
          />
        </div>
      </section>
    </Tooltip>
  );
};
