import { useId, type ChangeEvent } from "react";
import styles from "./Input.module.css";
import { classNames } from "../../utils/classNames";
import type { InputProps, InputType, InputValueOf } from "./Input.types";

function parseValue<T extends InputType>(
  type: T,
  raw: string,
): InputValueOf<T> {
  if (type === "number") {
    const parsed = raw === "" ? Number.NaN : Number(raw);
    return parsed as InputValueOf<T>;
  }
  return raw as InputValueOf<T>;
}

export function Input<T extends InputType = "text">(props: InputProps<T>) {
  const {
    type = "text" as T,
    size = "md",
    label,
    helperText,
    error,
    fullWidth = false,
    onValueChange,
    onChange,
    className,
    id,
    ...rest
  } = props;

  const autoId = useId();
  const inputId = id ?? autoId;
  const messageId = error || helperText ? `${inputId}-msg` : undefined;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    onValueChange?.(parseValue(type, event.target.value), event);
  };

  const wrapperClasses = classNames(
    styles.wrapper,
    styles[`size_${size}`],
    fullWidth && styles.fullWidth,
    error && styles.invalid,
    className,
  );

  return (
    <div className={wrapperClasses}>
      {label ? (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      ) : null}
      <input
        {...rest}
        id={inputId}
        type={type}
        className={styles.input}
        aria-invalid={error ? true : undefined}
        aria-describedby={messageId}
        onChange={handleChange}
      />
      {error || helperText ? (
        <span id={messageId} className={error ? styles.error : styles.helper}>
          {error ?? helperText}
        </span>
      ) : null}
    </div>
  );
}
