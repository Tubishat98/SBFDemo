import { Flex, Span } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { SbfButton } from "../../components/SbfButton";
import { useState } from "react";
import { FormField } from "../../components/formField/FormField";
import type { FieldConfig } from "../../types/FormFieldTypes";

type Values = {
  dob: string;
  gender: string;
};

const DobGenderPage = () => {
  const nav = useNavigate();

  const [values, setValues] = useState<Values>({ dob: "", gender: "" });

  const setValue = <K extends keyof Values>(name: K, value: Values[K]) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const dobFields: FieldConfig[] = [
    {
      name: "dob",
      label: "",
      type: "date",
      required: false,
    },
  ];

  const genderFields: FieldConfig[] = [
    {
      name: "gender",
      label: "",
      type: "select",
      required: false,
      placeholder: "Select gender",
      options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" },
        { label: "Prefer not to say", value: "prefer_not_to_say" },
      ],
    },
  ];

  const isDisabled = !values.dob || !values.gender;

  return (
    <Flex
      direction="column"
      minH="100vh"
      pt="calc(env(safe-area-inset-top) + 50px)"
      pb="calc(env(safe-area-inset-bottom))"
      pl={"32px"}
      pr={"32px"}
      gap={6}
    >
      <Flex direction="column">
        <Span fontSize="32px" lineHeight="40px" color="black">
          Date of Birth
        </Span>
        <Span fontSize="18px" lineHeight="24px" color="#525866" pt={2}>
          Let’s start with this
        </Span>
      </Flex>

      {/* DOB */}
      <FormField<Values>
        fields={dobFields}
        values={values}
        setValue={setValue}
      />

      {/* Gender heading (your custom Span) */}
      <Span fontSize="32px" lineHeight="40px" color="black">
        Gender
      </Span>

      {/* Gender */}
      <FormField<Values>
        fields={genderFields}
        values={values}
        setValue={setValue}
      />

      <SbfButton
        variant="primary"
        mt="auto"
        onClick={() => nav("/contact-details")}
        isDisabled={isDisabled}
      >
        Next
      </SbfButton>
    </Flex>
  );
};

export default DobGenderPage;
