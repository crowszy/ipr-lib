import type { ChangeEvent, InputHTMLAttributes, ReactNode } from "react";
import type { Size } from "../../types/common";
type CheckboxBaseProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "checked" | "defaultChecked" | "onChange" | "size"> & {
    label?: ReactNode;
    labelColor?: string;
    size?: Size;
    error?: ReactNode;
    onCheckedChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
    onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
};
export type CheckboxProps = (CheckboxBaseProps & {
    checked: boolean;
    defaultChecked?: never;
}) | (CheckboxBaseProps & {
    checked?: never;
    defaultChecked?: boolean;
});
export {};
//# sourceMappingURL=Checkbox.types.d.ts.map