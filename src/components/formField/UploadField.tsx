import { useMemo, useRef, useState } from "react";
import { Box, Button, Flex, Input, Text, Icon } from "@chakra-ui/react";
import { useColorModeValue } from "../ui/color-mode";
import { FiUploadCloud } from "react-icons/fi";

type UploadFieldTranslations = {
  selectFile: string;
  remove: string;
};

type Props = {
  value: File[];
  onChange: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  helperText?: string;
  dir?: "ltr" | "rtl";
  translations?: UploadFieldTranslations;
};

const defaultTranslations: UploadFieldTranslations = {
  selectFile: "Select a file",
  remove: "Remove",
};

export function UploadField({
  value,
  onChange,
  accept = ".jpg,.jpeg,.png,.pdf",
  multiple = false,
  disabled = false,
  helperText = "JPG, PNG or PDF, file size no more than 10MB",
  dir = "ltr",
  translations = defaultTranslations,
}: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const borderColor = useColorModeValue("gray.300", "whiteAlpha.300");
  const borderColorHover = useColorModeValue("gray.400", "whiteAlpha.400");
  const textMuted = useColorModeValue("gray.500", "whiteAlpha.600");
  const titleColor = useColorModeValue("gray.700", "whiteAlpha.800");
  const dragBg = useColorModeValue("gray.50", "whiteAlpha.50");
  const fileRowHoverBg = useColorModeValue("gray.50", "whiteAlpha.50");

  const acceptLabel = useMemo(() => helperText, [helperText]);

  const pickFiles = () => {
    if (disabled) return;
    inputRef.current?.click();
  };

  const addFiles = (files: File[]) => {
    if (!files.length) return;
    onChange(multiple ? [...value, ...files] : files.slice(0, 1));
  };

  return (
    <Box w="full" dir={dir}>
      <Input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        display="none"
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          addFiles(files);
          e.currentTarget.value = "";
        }}
      />

      <Box
        role="button"
        tabIndex={disabled ? -1 : 0}
        onClick={pickFiles}
        onKeyDown={(e) => {
          if (disabled) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            pickFiles();
          }
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!disabled) setIsDragging(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDragging(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDragging(false);
          if (disabled) return;
          const files = Array.from(e.dataTransfer.files ?? []);
          addFiles(files);
        }}
        w="full"
        minH="160px"
        borderWidth="2px"
        borderStyle="dashed"
        borderColor={borderColor}
        borderRadius="2xl"
        bg={isDragging ? dragBg : "transparent"}
        transition="background 120ms ease, border-color 120ms ease, transform 120ms ease"
        _hover={disabled ? undefined : { borderColor: borderColorHover }}
        _active={disabled ? undefined : { transform: "scale(0.998)" }}
        opacity={disabled ? 0.55 : 1}
        cursor={disabled ? "not-allowed" : "pointer"}
        px="6"
        py="10"
      >
        <Flex
          direction="column"
          align="center"
          justify="center"
          h="full"
          gap="2"
          textAlign="center"
        >
          <Icon as={FiUploadCloud} boxSize="8" color={textMuted} />
          <Text fontSize="lg" fontWeight="600" color={titleColor}>
            {translations.selectFile}
          </Text>
          <Text fontSize="sm" color={textMuted}>
            {acceptLabel}
          </Text>
        </Flex>
      </Box>

      {value.length > 0 && (
        <Box mt="3">
          {value.map((f, idx) => (
            <Flex
              key={`${f.name}-${idx}`}
              justify="space-between"
              align="center"
              py="2"
              px="2"
              borderRadius="md"
              direction={dir === "rtl" ? "row-reverse" : "row"}
              _hover={disabled ? undefined : { bg: fileRowHoverBg }}
            >
              <Text
                fontSize="sm"
                maxLines={1}
                maxW="70%"
                textAlign={dir === "rtl" ? "right" : "left"}
              >
                {f.name}
              </Text>
              <Button
                size="sm"
                variant="outline"
                disabled={disabled}
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(value.filter((_, i) => i !== idx));
                }}
              >
                {translations.remove}
              </Button>
            </Flex>
          ))}
        </Box>
      )}
    </Box>
  );
}
