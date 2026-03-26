import { defineRecipe } from "@chakra-ui/react";

export const SbfButtonRecipe = defineRecipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    gap: "3",
    fontWeight: "600",
    transitionProperty: "common",
    transitionDuration: "fast",
    userSelect: "none",
    whiteSpace: "nowrap",
    lineHeight: "1",
    touchAction: "manipulation",

    _focusVisible: {
      outline: "2px solid",
      outlineColor: "buttonPrimary",
      outlineOffset: "2px",
    },

    _disabled: {
      opacity: 0.6,
      cursor: "not-allowed",
      pointerEvents: "none",
    },
  },

  variants: {
    variant: {
      primary: {
        backgroundColor: "buttonPrimary",
        color: "white",
        borderRadius: "12px",
        _hover: { bg: "primary.700" },
        _active: { bg: "primary.700" },
      },
      secondary: {
        backgroundColor: "buttonSecondary",
        color: "black",
        borderRadius: "12px",
        borderWidth: "1px",
        borderColor: "#E1E4EA",
        _hover: { bg: "primary.50" },
        _active: { bg: "primary.50" },
      },
      text: {
        backgroundColor: "transparent",
        color: "black",
        borderWidth: "0",
        paddingInline: "0",
        height: "auto",
        minHeight: "unset",
        borderRadius: "0",
        justifyContent: "center",
      },
    },

    shadow: {
      on: {
        boxShadow: "inset 0 1px 0 #FFFFFF40, inset 0 -1px 0 #00000040",
      },
      off: {
        boxShadow: "none",
      },
    },

    size: {
      sm: { h: "11", px: "8", fontSize: "md" },
      md: { h: "12", px: "9", fontSize: "lg" },
      lg: { h: "14", px: "10", fontSize: "xl" },
    },

    justify: {
      start: {
        justifyContent: "flex-start",
        textAlign: "start",
      },
      center: {
        justifyContent: "center",
        textAlign: "center",
      },
      end: {
        justifyContent: "flex-end",
        textAlign: "end",
      },
      between: {
        justifyContent: "space-between",
        textAlign: "start",
      },
    },
  },

  defaultVariants: {
    variant: "primary",
    size: "md",
    justify: "center",
  },
});
