import { Box } from "@mui/system";

import { Icon } from "@components";

import st from "./invite-referral-button.module.css";

type Props = {
  children: any
}

export const InviteReferralButton = ({
  children
}: Props) => {
  return (
    <button className={ st.button }>
      <Box
        mr="auto"
        ml={ .5 }
      >
        { children }
      </Box>

      <div className={ st.icon }>
        <Icon
          name="loyalty-add-user"
          size="24"
        />
      </div>
    </button>
  );
};
