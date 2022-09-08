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
}

type Props = {
  data: any
}

const taskTypes = {
  purple: {
    backgroundColor: "radial-gradient(77.38% 100% at 50% 100%, #2a1f42 0%, #171a1b 89.58%)",
    iconColor: "#573a95",
    timerColor: "#573a95",
  }
};

export const QuestTask = ({
  data
}: Props) => {
  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const sendForm = (values: FormFields) => {
    console.log("values: ", values);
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

  return (
    <Tooltip
      value={ !isWalletConnected ? "Login via Wallet to start task" : "" }
      placement="top"
      followCursor
    >
      <section
        className={ classnames(st.wrapper, { [st.blocked]: !isWalletConnected }) }
        style={ { background: taskTypes.purple.backgroundColor } }
      >
        {/* <div className={ st.error }>
          <Icon name="allarm" size="16" />

          <Box
            component="p"
            className="c-font-10-16 c-font-color"
            ml={ .5 }
          >@yourname doesn’t follow projectname on Twitter</Box>
        </div> */}

        <div className={ classnames( st.left ) }>
          <div className={ st.score } style={ { color: taskTypes.purple.iconColor } }>
            <Icon name="loyalty-1" size="64" />

            <p className={ classnames( st.point, "c-font-24-29 c-fw-500 c-font-color") }>2,360pnts</p>
          </div>
        </div>

        <section className={ st.content }>
          <header className={ st.header }>
            <p className="c-font-24-29 c-fw-500 c-font-color">Weekly quest</p>

            {/* <div className={ st.timer }>
              <TimeStatus dateStart={ 1662111346000 } dateEnd={ 1662630944000 } color={ taskTypes.purple.timerColor }/>
            </div> */}
          </header>

          <p className="c-font-14-18 c-font-color">Sunc ultricies dictum orci, sit amet scelerisque odio inter?</p>

          <Box
            component="form"
            className={ st["form-goriz"] }
            mt={ 1 }
            autoComplete="off"
            onSubmit={ (e: any) => {
              e.preventDefault();
              formik.handleSubmit();
            } }
          >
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

            <Box ml={ 1 }>
              <Button
                className={ st.button }
                loading={ false }
                style="task"
                size="task"
                type="submit"
                disabled={ !formik.isValid }
              >
                Send
              </Button>
            </Box>
          </Box>
        </section>
      </section>
    </Tooltip>
  );
};
