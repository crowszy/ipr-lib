import type { ChangeEvent, InputHTMLAttributes, ReactNode } from "react";
import type { Size } from "../../types/common";
export type InputTypeMap = {
    text: string;
    number: number;
};
export type InputType = keyof InputTypeMap;
export type InputValueOf<T extends InputType> = InputTypeMap[T];
type InputBaseProps<T extends InputType> = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange" | "size"> & {
    type?: T;
    size?: Size;
    label?: ReactNode;
    helperText?: ReactNode;
    error?: ReactNode;
    fullWidth?: boolean;
    onValueChange?: (value: InputValueOf<T>, event: ChangeEvent<HTMLInputElement>) => void;
    onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
};
export type InputProps<T extends InputType = "text"> = (InputBaseProps<T> & {
    value: InputValueOf<T>;
    defaultValue?: never;
}) | (InputBaseProps<T> & {
    value?: never;
    defaultValue?: InputValueOf<T>;
});
export {};
//# sourceMappingURL=Input.types.d.ts.map