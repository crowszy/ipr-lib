import styles from "./Button.module.css";
import { classNames } from "../../utils/classNames";
import type { ButtonProps } from "./Button.types";

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    loading = false,
    fullWidth = false,
    leftSlot,
    rightSlot,
    className,
    children,
    disabled,
    type = "button",
    ...rest
  } = props;

  const isDisabled = loading || disabled;

  const classes = classNames(
    styles.root,
    styles[`variant_${variant}`],
    styles[`size_${size}`],
    fullWidth && styles.fullWidth,
    loading && styles.loading,
    className,
  );

  return (
    <button
      {...rest}
      type={type}
      className={classes}
      disabled={isDisabled}
      aria-busy={loading || undefined}
    >
      {leftSlot ? <span className={styles.slot}>{leftSlot}</span> : null}
      <span className={styles.label}>{children}</span>
      {rightSlot ? <span className={styles.slot}>{rightSlot}</span> : null}
    </button>
  );
}
