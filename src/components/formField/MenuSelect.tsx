import { Box, Button, Menu, Text } from "@chakra-ui/react";
import { useUser } from "../../context/UserContext";

type Option = { label: string; value: string };

type Props = {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  disabled?: boolean;
  fullWidth?: boolean;
};

export function MenuSelect({
  value,
  onChange,
  options,
  placeholder = "Select...",
  disabled,
  fullWidth = true,
}: Props) {
  const { isRTL } = useUser();
  const selected = options.find((o) => o.value === value);

  return (
    <Box dir={isRTL ? "rtl" : "ltr"}>
      <Menu.Root>
        <Menu.Trigger asChild disabled={disabled}>
          <Button
            type="button"
            variant="outline"
            w={fullWidth ? "full" : "auto"}
            justifyContent="space-between"
            borderColor="#E1E4EA"
            h="48px"
            px="14px"
            fontSize="16px"
            borderRadius="12px"
            disabled={disabled}
            background="#fff"
            textAlign="start"
            dir={isRTL ? "row-reverse" : "row"}
          >
            <Text
              as="span"
              color={selected ? "inherit" : "gray.500"}
              textAlign="start"
              flex="1"
            >
              {selected?.label ?? placeholder}
            </Text>

            <Box
              as="span"
              aria-hidden="true"
              opacity={0.7}
              ms={isRTL ? 0 : 2}
              me={isRTL ? 2 : 0}
            >
              ▾
            </Box>
          </Button>
        </Menu.Trigger>

        <Menu.Positioner>
          <Menu.Content
            w={fullWidth ? "var(--trigger-width)" : "auto"}
            borderRadius="12px"
            borderColor="#E1E4EA"
            p="1"
            dir={isRTL ? "rtl" : "ltr"}
          >
            {options.map((opt) => (
              <Menu.Item
                key={opt.value}
                value={opt.value}
                onClick={() => onChange(opt.value)}
                borderRadius="10px"
                justifyContent="flex-start"
                textAlign="start"
              >
                {opt.label}
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    </Box>
  );
}
