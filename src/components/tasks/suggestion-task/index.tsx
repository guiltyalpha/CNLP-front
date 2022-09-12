import { useState, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/system";
import classnames from "classnames";
import { FormikProps, useFormik } from "formik";
import { Icon, TimeStatus, Input, Button, Tooltip } from "@components";
import * as yup from "yup";

import { AppContext } from "@context";

import st from "../tasks.module.css";

interface FormFields {
  answer: string
  email: string
}

type Props = {
  data: any
}

export const SuggestionsTask = ({
  data
}: Props) => {
  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const [isError, setError] = useState<boolean>(false);

  const sendForm = (values: FormFields) => {
    console.log("values: ", values);
  };

  const initialValues: FormFields = {
    answer: "",
    email: "",
  };

  const validationSchema = yup.object({
    answer: yup.string().trim().required("This field is required"),
    // eslint-disable-next-line no-useless-escape
    email: yup.string().trim().required("This field is required").matches(/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, "The email you've entered is invalid"),
  });

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    validationSchema: validationSchema,
    onSubmit: sendForm,
  });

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
      <section className={ classnames(st.wrapper, st["wrapper-suggestion"], { [st.blocked]: !isWalletConnected }) }>
        { isError && (
          <div className={ st.error }>
            <Icon name="allarm" size="16" />

            <Box
              component="p"
              className="c-font-10-16 c-font-color"
              ml={ .5 }
            >@yourname doesn’t follow projectname on Twitter</Box>
          </div>
        ) }

        <div className={ classnames( st.left ) }>
          <div className={ classnames( st.score, st["score-suggestion"] ) }>
            <Icon name="loyalty-suggestion" size="64" />

            <p className={ classnames( st.point, "c-font-24-29 c-fw-500 c-font-color") }>2,360pnts</p>
          </div>
        </div>

        <section className={ st.content }>
          <p className="c-font-24-29 c-fw-500 c-font-color">Suggestions</p>

          <p className="c-font-14-18 c-font-color">Please recommend resources that will help new users understand the terminology of the world of NFT tokens and blockchain</p>

          <Box
            component="form"
            className={ st["form-vertical"] }
            mt={ 1 }
            autoComplete="off"
            onSubmit={ (e: any) => {
              e.preventDefault();
              formik.handleSubmit();
            } }
          >
            <Box mb={ 1 }>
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

            <Box mb={ 1 }>
              <Input
                className="c-full-width"
                placeholder="Your email"
                name="email"
                styles="secondary"
                value={ formik.values.email }
                error={ (formik.touched.email && Boolean(formik.errors.email)) }
                errortext={ formik.errors.email }
                onChange={ (e) => {
                  formik.setTouched({ ...formik.touched, email: true });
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
              Send answer
            </Button>
          </Box>
        </section>

        <div className={ st.timer }>
          <TimeStatus dateStart={ 1662111346000 } dateEnd={ 1662630944000 } color="var(--tasks-suggestion-text-color)"/>
        </div>
      </section>
    </Tooltip>
  );
};
