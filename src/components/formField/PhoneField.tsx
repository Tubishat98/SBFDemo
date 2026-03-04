import { Box } from "@chakra-ui/react";
import { PhoneInput } from "react-international-phone";

type Props = {
  value: string;
  onChange: (value: string) => void;
  defaultCountry?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizeStyles = {
  sm: { h: 44, radius: 12, font: 14, padX: 12 },
  md: { h: 48, radius: 12, font: 16, padX: 14 },
  lg: { h: 56, radius: 14, font: 18, padX: 16 },
} as const;

export function PhoneField({
  value,
  onChange,
  defaultCountry = "jo",
  disabled,
  size = "md",
}: Props) {
  const s = sizeStyles[size];

  return (
    <Box
      w="full"
      css={{
        ".react-international-phone": { width: "100%" },
        ".react-international-phone-input-container": { width: "100%" },

        ".react-international-phone-country-selector": {
          height: `${s.h}px`,
          borderColor: "#E1E4EA",
          borderRightWidth: "0px",
          borderRadius: `${s.radius}px 0 0 ${s.radius}px`,
        },

        ".react-international-phone-input": {
          width: "100%",
          height: `${s.h}px`,
          borderColor: "#E1E4EA",
          borderRadius: `0 ${s.radius}px ${s.radius}px 0`,
          fontSize: `${s.font}px`,
          paddingInline: `${s.padX}px`,
        },
      }}
    >
      <PhoneInput
        defaultCountry={defaultCountry}
        value={value}
        onChange={onChange}
        disabled={disabled}
        inputProps={{
          inputMode: "tel",
          placeholder: "Phone number",
        }}
      />
    </Box>
  );
}
