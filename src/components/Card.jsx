// Reusable rounded content card matching the hospital homepage visual style.
import React from "react";
import { theme } from "../theme/theme";

const Card = ({ variant = "light", className = "", children }) => {
  const baseClass = theme.cards[variant] || theme.cards.light;
  return <div className={`${baseClass} ${className}`}>{children}</div>;
};

export default Card;
