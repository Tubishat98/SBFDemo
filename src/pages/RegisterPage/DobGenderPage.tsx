import { Flex, Span } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { SbfButton } from "../../components/SbfButton";
import { useState } from "react";
import { FormField } from "../../components/formField/FormField";
import type { FieldConfig } from "../../types/FormFieldTypes";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";

type Values = {
  dob: string;
  gender: string;
};

const DobGenderPage = () => {
  const nav = useNavigate();
  const { language, isRTL } = useUser();
  const t = translations[language];
  const dir = isRTL ? "rtl" : "ltr";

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
      placeholder: t.dobGender.selectGender,
      options: [
        { label: t.dobGender.male, value: "male" },
        { label: t.dobGender.female, value: "female" },
        { label: t.dobGender.preferNotToSay, value: "prefer_not_to_say" },
      ],
    },
  ];

  const isDisabled = !values.dob || !values.gender;

  return (
    <Flex
      direction="column"
      minH="100dvh"
      pt="calc(env(safe-area-inset-top, 0px) + 50px)"
      pb="calc(env(safe-area-inset-bottom,0px) + 20px)"
      pl="32px"
      pr="32px"
      gap={6}
      dir={dir}
    >
      <Flex direction="column">
        <Span
          fontSize="32px"
          lineHeight="40px"
          color="black"
          textAlign={isRTL ? "right" : "left"}
        >
          {t.dobGender.dateOfBirth}
        </Span>
        <Span
          fontSize="18px"
          lineHeight="24px"
          color="#525866"
          pt={2}
          textAlign={isRTL ? "right" : "left"}
        >
          {t.dobGender.letsStartWithThis}
        </Span>
      </Flex>

      <FormField<Values>
        fields={dobFields}
        values={values}
        setValue={setValue}
        dir={dir}
        translations={t.formField}
      />

      <Span
        fontSize="32px"
        lineHeight="40px"
        color="black"
        textAlign={isRTL ? "right" : "left"}
      >
        {t.dobGender.gender}
      </Span>

      <FormField<Values>
        fields={genderFields}
        values={values}
        setValue={setValue}
        dir={dir}
        translations={t.formField}
      />

      <SbfButton
        variant="primary"
        mt="auto"
        onClick={() => nav("/contact-details")}
        isDisabled={isDisabled}
      >
        {t.dobGender.next}
      </SbfButton>
    </Flex>
  );
};

export default DobGenderPage;
