import { Box, Flex, HStack, Span, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { SbfButton } from "../../components/SbfButton";
import { useState } from "react";
import { FormField } from "../../components/formField/FormField";
import type { FieldConfig } from "../../types/FormFieldTypes";
import { AiFillExclamationCircle } from "react-icons/ai";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";

type Values = {
  email: string;
  firstName: string;
  lastName: string;
};

const ContactDetails = () => {
  const nav = useNavigate();
  const { language, isRTL } = useUser();
  const t = translations[language];
  const dir = isRTL ? "rtl" : "ltr";

  const [values, setValues] = useState<Values>({
    email: "",
    firstName: "",
    lastName: "",
  });

  const setValue = <K extends keyof Values>(name: K, value: Values[K]) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const emailField: FieldConfig[] = [
    {
      name: "email",
      label: t.contactDetails.emailAddress,
      type: "text",
      required: false,
      placeholder: t.contactDetails.emailPlaceholder,
    },
  ];

  const firstNameField: FieldConfig[] = [
    {
      name: "firstName",
      label: t.contactDetails.firstName,
      type: "text",
      required: false,
      placeholder: t.contactDetails.firstNamePlaceholder,
    },
  ];

  const lastNameField: FieldConfig[] = [
    {
      name: "lastName",
      label: t.contactDetails.lastName,
      type: "text",
      required: false,
      placeholder: t.contactDetails.lastNamePlaceholder,
    },
  ];

  const isDisabled = !values.email || !values.firstName || !values.lastName;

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
      <Span
        fontSize="32px"
        lineHeight="40px"
        color="black"
        textAlign={isRTL ? "right" : "left"}
      >
        {t.contactDetails.title}
      </Span>

      <Box>
        <FormField<Values>
          fields={emailField}
          values={values}
          setValue={setValue}
          dir={dir}
          translations={t.formField}
        />

        <HStack
          mt={2}
          align="center"
          color="#525866"
          justify={isRTL ? "flex-end" : "flex-start"}
        >
          <AiFillExclamationCircle />
          <Text
            fontSize="12px"
            lineHeight="16px"
            m={0}
            textAlign={isRTL ? "right" : "left"}
          >
            {t.contactDetails.confirmationLater}
          </Text>
        </HStack>
      </Box>

      <Flex gap={4} direction={isRTL ? "row-reverse" : "row"}>
        <Flex flex={1}>
          <FormField<Values>
            fields={firstNameField}
            values={values}
            setValue={setValue}
            dir={dir}
            translations={t.formField}
          />
        </Flex>

        <Flex flex={1}>
          <FormField<Values>
            fields={lastNameField}
            values={values}
            setValue={setValue}
            dir={dir}
            translations={t.formField}
          />
        </Flex>
      </Flex>

      <SbfButton
        variant="primary"
        mt="auto"
        onClick={() => nav("/intrests")}
        isDisabled={isDisabled}
      >
        {t.contactDetails.next}
      </SbfButton>
    </Flex>
  );
};

export default ContactDetails;
