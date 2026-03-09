import { Box, Button, Menu, Text } from "@chakra-ui/react";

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
  const selected = options.find((o) => o.value === value);

  return (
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
          background={'#fff'}
        >
          <Text as="span" color={selected ? "inherit" : "gray.500"}>
            {selected?.label ?? placeholder}
          </Text>
          <Box as="span" aria-hidden="true" opacity={0.7}>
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
        >
          {options.map((opt) => (
            <Menu.Item
              key={opt.value}
              value={opt.value}
              onClick={() => onChange(opt.value)}
              borderRadius="10px"
            >
              {opt.label}
            </Menu.Item>
          ))}
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  );
}
