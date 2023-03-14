import { Item } from "../Item";

import { ILoyaltyHeroItem } from "@models";

import st from "./items.module.css";
import { t } from "@lingui/macro";

export const Items = () => {
  const loyaltyHeroItems: ILoyaltyHeroItem[] = [
    {
      id: 1,
      text: t({
        id: "With AlphaQuest you can earn crypto by completing tasks of our partners.",
        message:
          "With AlphaQuest you can earn crypto by completing tasks of our partners.",
      }),
      icon: "loyalty-crown",
      hideArrow: false,
      width: 278,
    },
    {
      id: 2,
      text: t({
        id: "Tasks can range from making a retweet to filling out project feedback forms.",
        message:
          "Tasks can range from making a retweet to filling out project feedback forms.",
      }),
      icon: "loyalty-report",
      hideArrow: false,
      width: 278,
    },
    {
      id: 3,
      text: t({
        id: "We discourage bot activity by using our AI algorithm for checking of social activity, so only real user will compete for prizes",
        message:
          "We discourage bot activity by using our AI algorithm for checking of social activity, so only real user will compete for prizes",
      }),
      icon: "loyalty-every-user",
      hideArrow: true,
      width: 328,
    },
  ];

  return (
    <div className={st.items}>
      {loyaltyHeroItems.map((item: ILoyaltyHeroItem) => (
        <Item
          key={item.id}
          text={item.text}
          icon={item.icon}
          hideArrow={item.hideArrow}
        />
      ))}
    </div>
  );
};
