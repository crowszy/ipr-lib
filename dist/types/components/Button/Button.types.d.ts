import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { Size, Variant } from "../../types/common";
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    size?: Size;
    loading?: boolean;
    leftSlot?: ReactNode;
    rightSlot?: ReactNode;
    fullWidth?: boolean;
};
//# sourceMappingURL=Button.types.d.ts.map