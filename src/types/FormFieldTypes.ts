export type FieldType =
  | "text"
  | "textarea"
  | "phone"
  | "select"
  | "date"
  | "upload";

export type Option = { label: string; value: string };

export type FieldConfig = {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;

  options?: Option[];
  defaultCountry?: string;

  accept?: string;
  multiple?: boolean;
};
