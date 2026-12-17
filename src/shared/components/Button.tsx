import { forwardRef } from "react";
import type { ButtonProps } from "../types";

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ type = "button", ...props }, ref) => (
    <button ref={ref} type={type} {...props} />
  ),
);

Button.displayName = "Button";

export default Button;
