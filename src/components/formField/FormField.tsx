import { Box, Flex, Input, Text, Textarea } from "@chakra-ui/react";
import type { FieldConfig } from "../../types/FormFieldTypes";
import { PhoneField } from "./PhoneField";
import { UploadField } from "./UploadField";
import { MenuSelect } from "./MenuSelect";

export function FormField<TValues extends Record<string, unknown>>({
  fields,
  values,
  setValue,
  disabled,
}: {
  fields: FieldConfig[];
  values: TValues;
  setValue: <K extends keyof TValues>(name: K, value: TValues[K]) => void;
  disabled?: boolean;
}) {
  return (
    <Flex direction="column" gap="4" w="full">
      {fields.map((f) => {
        const key = f.name as keyof TValues;
        const v = values[key];

        return (
          <Box key={f.name} w="full">
            <Text mb="1" fontWeight="600">
              {f.label} {f.required ? "*" : ""}
            </Text>

            {f.type === "text" && (
              <Input
                value={(v as string | undefined) ?? ""}
                placeholder={f.placeholder}
                disabled={disabled}
                onChange={(e) =>
                  setValue(key, e.target.value as TValues[typeof key])
                }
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
              />
            )}

            {f.type === "phone" && (
              <PhoneField
                value={(v as string | undefined) ?? ""}
                onChange={(val) => setValue(key, val as TValues[typeof key])}
                defaultCountry={f.defaultCountry ?? "jo"}
                disabled={disabled}
                size="md"
              />
            )}

            {f.type === "select" && (
              <MenuSelect
                value={(v as string | undefined) ?? ""}
                onChange={(val) => setValue(key, val as TValues[typeof key])}
                options={f.options ?? []}
                placeholder={f.placeholder ?? "Select..."}
                disabled={disabled}
                fullWidth
              />
            )}

            {f.type === "date" && (
              <Input
                type="date"
                value={(v as string | undefined) ?? ""}
                disabled={disabled}
                onChange={(e) =>
                  setValue(key, e.target.value as TValues[typeof key])
                }
              />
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
              />
            )}
          </Box>
        );
      })}
    </Flex>
  );
}
