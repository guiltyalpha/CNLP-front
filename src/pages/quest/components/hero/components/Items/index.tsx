import { Item } from "../Item";

import { loyaltyHeroItems, ILoyaltyHeroItem } from "@models";

import st from "./items.module.css";

export const Items = () => {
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
