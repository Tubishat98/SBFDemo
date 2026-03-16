import { Box, Flex, Input, Text, Textarea, InputGroup } from "@chakra-ui/react";
import type { FieldConfig } from "../../types/FormFieldTypes";
import { PhoneField } from "./PhoneField";
import { UploadField } from "./UploadField";
import { MenuSelect } from "./MenuSelect";
import { FaRegCalendarAlt } from "react-icons/fa";

type FormFieldTranslations = {
  selectPlaceholder: string;
  datePlaceholder: string;
  uploadField: {
    selectFile: string;
    remove: string;
    helperText: string;
  };
};

type Props<TValues extends Record<string, unknown>> = {
  fields: FieldConfig[];
  values: TValues;
  setValue: <K extends keyof TValues>(name: K, value: TValues[K]) => void;
  disabled?: boolean;
  dir?: "ltr" | "rtl";
  translations: FormFieldTranslations;
};

export function FormField<TValues extends Record<string, unknown>>({
  fields,
  values,
  setValue,
  disabled,
  dir = "ltr",
  translations,
}: Props<TValues>) {
  function formatDDMMYYYY(iso?: string) {
    if (!iso) return "";
    const [y, m, d] = iso.split("-");
    if (!y || !m || !d) return "";
    return `${d}/${m}/${y}`;
  }

  const isRtl = dir === "rtl";

  return (
    <Flex direction="column" gap="4" w="full" dir={dir}>
      {fields.map((f) => {
        const key = f.name as keyof TValues;
        const v = values[key];

        return (
          <Box key={f.name} w="full">
            <Text mb="1" fontWeight="510" textAlign={isRtl ? "right" : "left"}>
              {f.label}
              {f.required ? " *" : ""}
            </Text>

            {f.type === "text" && (
              <Input
                value={(v as string | undefined) ?? ""}
                placeholder={f.placeholder}
                disabled={disabled}
                onChange={(e) =>
                  setValue(key, e.target.value as TValues[typeof key])
                }
                borderRadius="12px"
                fontSize="16px"
                textAlign={isRtl ? "right" : "left"}
                dir={dir}
              />
            )}

            {f.type === "textarea" && (
              <Textarea
                value={(v as string | undefined) ?? ""}
                placeholder={f.placeholder}
                disabled={disabled}
                onChange={(e) =>
                  setValue(key, e.target.value as TValues[typeof key])
                }
                borderRadius="12px"
                borderColor="#E1E4EA"
                background="#fff"
                size="lg"
                textAlign={isRtl ? "right" : "left"}
                dir={dir}
              />
            )}

            {f.type === "phone" && (
              <PhoneField
                value={(v as string | undefined) ?? ""}
                onChange={(val) => setValue(key, val as TValues[typeof key])}
                defaultCountry={f.defaultCountry ?? "jo"}
                disabled={disabled}
                size="md"
                dir={dir}
              />
            )}

            {f.type === "select" && (
              <MenuSelect
                value={(v as string | undefined) ?? ""}
                onChange={(val) => setValue(key, val as TValues[typeof key])}
                options={f.options ?? []}
                placeholder={f.placeholder ?? translations.selectPlaceholder}
                disabled={disabled}
                fullWidth
                dir={dir}
              />
            )}

            {f.type === "date" && (
              <Box position="relative" w="full">
                <InputGroup
                  startElement={<FaRegCalendarAlt />}
                  startElementProps={{ color: "gray.500" }}
                >
                  <Input
                    type="text"
                    readOnly
                    value={formatDDMMYYYY((v as string | undefined) ?? "")}
                    placeholder={translations.datePlaceholder}
                    borderRadius="12px"
                    size="lg"
                    ps="44px"
                    textAlign={isRtl ? "right" : "left"}
                    dir={dir}
                  />
                </InputGroup>

                <Input
                  id={`date-${String(f.name)}`}
                  type="date"
                  value={(v as string | undefined) ?? ""}
                  disabled={disabled}
                  onChange={(e) =>
                    setValue(key, e.target.value as TValues[typeof key])
                  }
                  position="absolute"
                  inset={0}
                  opacity={0}
                  pointerEvents="auto"
                  zIndex={1}
                  cursor="pointer"
                />
              </Box>
            )}

            {f.type === "upload" && (
              <UploadField
                value={(v as File[] | undefined) ?? []}
                onChange={(files) =>
                  setValue(key, files as TValues[typeof key])
                }
                accept={f.accept}
                multiple={f.multiple}
                disabled={disabled}
                helperText={translations.uploadField.helperText}
                translations={translations.uploadField}
                dir={dir}
              />
            )}
          </Box>
        );
      })}
    </Flex>
  );
}
