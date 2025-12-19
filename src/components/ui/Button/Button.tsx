import styles from "./styles.module.css";
import React from "react";

type ButtonVariant =
  | "primary"
  | "primary-slide"
  | "secondary"
  | "outline"
  | "ghost"
  | "custom_variant";

type ButtonSize = "sm" | "md" | "lg";
type ButtonRounded = "rounded-sm" | "rounded-md" | "rounded-lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
  rounded?: ButtonRounded;
}

const getButtonClasses = ({
  variant,
  size,
  fullWidth,
  className,
  rounded,
}: ButtonProps) => {
  let classes =
    "cursor-pointer uppercase shadow-none group relative inline-flex items-center justify-center font-semibold transition duration-300 ease-in-out whitespace-nowrap focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";
  switch (size) {
    case "sm":
      classes += " px-3 py-2 text-sm ";
      break;
    case "lg":
      classes += " px-8 py-3.5 text-lg";
      break;
    case "md":
    default:
      classes += " px-6 py-3 text-base";
      break;
  }
  if (rounded) {
    classes += " " + rounded;
  }
  switch (variant) {
    case "custom_variant":
      classes += styles["custom_variant"];
      break;

    case "primary-slide":
      classes +=
        " bg-[var(--color-accent)] text-white shadow-md overflow-hidden hover:shadow-lg focus:ring-blue-500";
      break;

    case "secondary":
      classes +=
        " bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400";
      break;
    case "outline":
      classes +=
        " bg-transparent border border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-500";
      break;
    case "ghost":
      classes +=
        " bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-300";
      break;
    case "primary":
    default:
      classes +=
        " bg-blue-600 text-white shadow-md hover:bg-blue-700 hover:shadow-lg focus:ring-blue-500";
      break;
  }
  if (fullWidth) {
    classes += " w-full";
  }
  if (className) {
    classes += ` ${className}`;
  }

  return classes;
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary", // Default to 'primary'
  size = "md", // Default to 'md'
  isLoading = false,
  fullWidth = false,
  className,
  disabled,
  rounded,
  ...rest
}) => {
  const classes = getButtonClasses({
    variant,
    size,
    fullWidth,
    className,
    isLoading,
    disabled,
    children,
    rounded,
    ...rest,
  });

  const content = (
    <>
      {/* Loading Spinner */}
      {isLoading ? (
        <>
          <svg
            className="animate-spin h-5 w-5 text-black "
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>{" "}
          <span className="ml-1"> Please wait </span>
        </>
      ) : (
        // Button Content (Text/Icon)
        children
      )}
    </>
  );

  // Special Rendering for the Sliding/Sweep Effect
  if (variant === "primary-slide") {
    return (
      <button
        className={classes}
        disabled={disabled || isLoading}
        suppressHydrationWarning
        {...rest}
      >
        {/* The Sweep Layer (Absolutely positioned pseudo-element) */}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[var(--color-accent1)] transition-transform duration-500 transform -translate-x-full group-hover:translate-x-0"
        />
        {/* Content sits above the sweep layer */}
        <span className="relative z-10">{content}</span>
      </button>
    );
  }

  // Standard Rendering for all other variants
  return (
    <button
      className={classes}
      disabled={disabled || isLoading}
      suppressHydrationWarning
      {...rest}
    >
      {content}
    </button>
  );
};
