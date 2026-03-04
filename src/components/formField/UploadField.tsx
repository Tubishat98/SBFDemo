import { Box, Button, Flex, Input, Text } from "@chakra-ui/react";

type Props = {
  value: File[];
  onChange: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
};

export function UploadField({
  value,
  onChange,
  accept,
  multiple,
  disabled,
}: Props) {
  return (
    <Box w="full">
      <Input
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          onChange(multiple ? [...value, ...files] : files.slice(0, 1));
          e.currentTarget.value = "";
        }}
      />

      {value.length > 0 && (
        <Box mt="2">
          {value.map((f, idx) => (
            <Flex
              key={`${f.name}-${idx}`}
              justify="space-between"
              align="center"
              py="1"
            >
              <Text fontSize="sm" maxLines={1} maxW="70%">
                {f.name}
              </Text>
              <Button
                size="sm"
                variant="outline"
                disabled={disabled}
                onClick={() => onChange(value.filter((_, i) => i !== idx))}
              >
                Remove
              </Button>
            </Flex>
          ))}
        </Box>
      )}
    </Box>
  );
}
