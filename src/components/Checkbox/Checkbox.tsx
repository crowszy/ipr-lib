import { useId, type ChangeEvent } from "react";
import styles from "./Checkbox.module.css";
import { classNames } from "../../utils/classNames";
import type { CheckboxProps } from "./Checkbox.types";

export function Checkbox(props: CheckboxProps) {
  const {
    label,
    labelColor,
    size = "md",
    error,
    onCheckedChange,
    onChange,
    className,
    id,
    disabled,
    ...rest
  } = props;

  const autoId = useId();
  const inputId = id ?? autoId;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    onCheckedChange?.(event.target.checked, event);
  };

  const rootClasses = classNames(
    styles.root,
    styles[`size_${size}`],
    disabled && styles.disabled,
    error && styles.invalid,
    className,
  );

  return (
    <label htmlFor={inputId} className={rootClasses}>
      <input
        {...rest}
        id={inputId}
        type="checkbox"
        className={styles.input}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        onChange={handleChange}
      />
      <span className={styles.box} aria-hidden="true" />
      {label ? (
        <span
          className={styles.label}
          style={labelColor ? { color: labelColor } : undefined}
        >
          {label}
        </span>
      ) : null}
      {error ? <span className={styles.error}>{error}</span> : null}
    </label>
  );
}
