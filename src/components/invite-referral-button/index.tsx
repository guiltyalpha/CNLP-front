import { Box } from "@mui/system";
import { useContextSelector } from "use-context-selector";

import { Icon } from "@components";
import { AppContext } from "@context";

import st from "./invite-referral-button.module.css";

type Props = {
  children: any
}

export const InviteReferralButton = ({
  children
}: Props) => {
  const setIsInviteReferralsPopupOpen = useContextSelector(AppContext, state => state.setIsInviteReferralsPopupOpen);

  return (
    <button
      className={ st.button }
      onClick={ () => {
        if(setIsInviteReferralsPopupOpen) {
          setIsInviteReferralsPopupOpen(true);
        }
      } }
    >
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
