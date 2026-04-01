"use client";

import * as React from "react";
import { chakra, type HTMLChakraProps } from "@chakra-ui/react";
import type { RecipeVariantProps } from "@chakra-ui/react";
import { SbfButtonRecipe } from "../styles/Recipes/shared-button.recipe";
import { useUser } from "../context/UserContext";

const StyledButton = chakra("button", SbfButtonRecipe);

type BaseProps = HTMLChakraProps<"button">;
type VariantProps = RecipeVariantProps<typeof SbfButtonRecipe>;

export type SbfButtonProps = Omit<BaseProps, "disabled"> &
  VariantProps & {
    leftIcon?: React.ReactNode;
    isDisabled?: boolean;
    isLoading?: boolean;
    loadingText?: string;
  };

export function SbfButton(props: SbfButtonProps) {
  const { isRTL } = useUser();

  const {
    leftIcon,
    children,
    isDisabled,
    isLoading,
    loadingText,
    onClick,
    ...rest
  } = props;

  const disabled = Boolean(isDisabled || isLoading);
  const dir = isRTL ? "rtl" : "ltr";

  return (
    <StyledButton
      {...rest}
      dir={dir}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      aria-busy={isLoading || undefined}
      onClick={(e) => {
        if (disabled) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      }}
    >
      {isLoading ? (
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            flexDirection: isRTL ? "row-reverse" : "row",
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 16,
              height: 16,
              borderRadius: "999px",
              border: "2px solid currentColor",
              borderRightColor: "transparent",
              display: "inline-block",
              animation: "sbf-spin 0.75s linear infinite",
              flex: "0 0 auto",
            }}
          />
          <span>{loadingText ?? children}</span>
        </span>
      ) : (
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            flexDirection: isRTL ? "row-reverse" : "row",
          }}
        >
          {leftIcon ? <span aria-hidden="true">{leftIcon}</span> : null}
          <span>{children}</span>
        </span>
      )}

      <style>{`
        @keyframes sbf-spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </StyledButton>
  );
}
