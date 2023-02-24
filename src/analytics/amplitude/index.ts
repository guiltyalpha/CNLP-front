import * as amplitudeClient from "@amplitude/analytics-browser";
import { add, init, track } from "@amplitude/analytics-browser";
import { webAttributionPlugin } from "@amplitude/plugin-web-attribution-browser";
import { pageViewTrackingPlugin } from "@amplitude/plugin-page-view-tracking-browser";

type EventTypes =
  | "signup_screen_view"
  | "signup_screen_tap"
  | "signup_complete"
  | "login_screen_view"
  | "login_screen_tap"
  | "login_complete"
  | "account_screen_view"
  | "account_claim_tap"
  | "quest_tasks_bar_tap"
  | "quest_tasks_filter_tap"
  | "quest_scoreboard_tap"
  | "quest_task_done"
  | "quest_share_tap"
  | "referral_share_tap"
  | "referral_screen_view"
  | "Push Notification Subs"
  | "Wallet Connect click - Init"
  | "Wallet Connect - done"
  | "Wallet Verify - done"
  | "Email Subscription"
  | "Page Visit";

interface EventProps {
  eventType: EventTypes;
  eventOptions?: Record<string, any>;
  userId?: string;
}

class Amplitude {
  public static captureEvent({ eventType, eventOptions, userId }: EventProps) {
    track(eventType, eventOptions, { user_id: userId });
  }

  public static initialize() {
    if (!process.env.REACT_APP_AMPLITUDE_API_KEY) {
      return;
    }

    add(
      pageViewTrackingPlugin(amplitudeClient, {
        trackHistoryChanges: "all",
      }),
    );
    add(webAttributionPlugin(amplitudeClient, {}));

    init(process.env.REACT_APP_AMPLITUDE_API_KEY, "");
  }
}

export default Amplitude;
