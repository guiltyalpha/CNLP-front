import { FormikProps, useFormik } from "formik";
import { Box } from "@mui/material";
import * as yup from "yup";

import { Icon, Button, Input } from "@components";
import { LoggerService } from "@services";

import st from "./username.module.css";

interface FormFields {
  username: string
}

export const Username = () => {
  const initialValues: FormFields = {
    username: "",
  };

  const validationSchema = yup.object({
    username: yup.string().trim().required("This field is required"),
  });

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    validationSchema: validationSchema,
    onSubmit: sendForm,
  });

  async function sendForm(values: FormFields) {
    // if(!putInvestor) {
    //   return;
    // }

    // if(values.referralCode === "") {
    //   navigate("/account");

    //   return;
    // }

    // try {
    //   await putInvestor({
    //     referralCode: values.referralCode
    //   });

    //   navigate("/account");
    // } catch (err: any) {
    //   LoggerService.error("Data fetching error", err);
    // }
  }

  return (
    <div className={ st.wrapper }>
      <div className={ st.content }>
        <Box
          className="c-font-20-24 c-fw-500 c-font-color"
          component="p"
          mb={ .5 }
        >Username</Box>

        <Box
          className="c-font-14-20 c-font-color"
          component="p"
          mb={ 3 }
        >By default, the name is part of your wallet number</Box>

        <form
          className={ st.form }
          autoComplete="off"
          onSubmit={ (e) => {
            e.preventDefault();
            formik.handleSubmit();
          } }
        >
          <Box mb={ { xs: 2, md: 3 } }>
            <Input
              className="c-full-width"
              placeholder="Username"
              name="username"
              value={ formik.values.username }
              error={ (formik.touched.username && Boolean(formik.errors.username)) }
              errortext={ formik.errors.username }
              onChange={ (e) => {
                formik.setTouched({ ...formik.touched, username: true });
                formik.handleChange(e);
              } }
            />
          </Box>

          <Button
            className={ st.butt }
            type="submit"
            style="task"
            size="medium"
            disabled={ Boolean(formik.errors.username) || formik.values.username === "" }
          >Save</Button>
        </form>
      </div>
    </div>
  );
};
