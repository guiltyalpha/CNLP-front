import { useMemo, useState, FC } from "react";
import { useContextSelector } from "use-context-selector";
import PhoneInputComp, {
  isValidPhoneNumber,
  Country,
} from "react-phone-number-input";
import { Box } from "@mui/material";
import classnames from "classnames";

import { AnalyticsContext } from "@context";

import st from "./phone-input.module.css";

type Props = {
  value: string;
  placeholder?: string;
  isPhoneInvalid: boolean;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  setIsPhoneInvalid: React.Dispatch<React.SetStateAction<boolean>>;
};

export const PhoneInput: FC<Props> = ({
  value,
  placeholder,
  isPhoneInvalid,
  setValue,
  setIsPhoneInvalid,
}) => {
  const [phoneErrorMessage, setPhoneErrorMessage] = useState<string>("");
  const [isTouched, setIsTouched] = useState<boolean>(false);
  const [isFocus, setIsFocus] = useState<boolean>(false);

  const userData = useContextSelector(
    AnalyticsContext,
    state => state.userData,
  );

  const userCountry = useMemo(() => {
    if (userData?.country) {
      return userData.country as Country;
    }

    return undefined;
  }, [userData]);

  return (
    <>
      <Box className="c-font-14-20 c-font-color" component="p" mb={1.2}>
        {placeholder}
      </Box>

      <Box
        className={classnames(st.wrapper, {
          [st.touched]: isTouched,
          [st.focus]: isFocus,
          [st.invalid]: isPhoneInvalid,
        })}
      >
        <PhoneInputComp
          international
          defaultCountry={userCountry}
          countryCallingCodeEditable={false}
          value={value}
          placeholder={placeholder}
          onChange={(value: string) => {
            if (value) {
              const isValid = isValidPhoneNumber(value);

              if (isValid) {
                setIsPhoneInvalid(false);
                setPhoneErrorMessage("");
              } else {
                setIsPhoneInvalid(true);
                setPhoneErrorMessage("Invalid phone number");
              }
            } else {
              setIsPhoneInvalid(true);
            }

            setValue(value);
          }}
          onFocus={() => {
            if (!isTouched) {
              setIsTouched(true);
              setPhoneErrorMessage("Invalid phone number");
            }
            setIsFocus(true);
          }}
          onBlur={() => setIsFocus(false)}
        />
      </Box>

      {isPhoneInvalid && (
        <Box className="c-font-14-19 c-font-color-4" component="p" mt={0.5}>
          {phoneErrorMessage}
        </Box>
      )}
    </>
  );
};
