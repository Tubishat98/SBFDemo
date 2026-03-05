import { Box, Flex, HStack, Span, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { SbfButton } from "../../components/SbfButton";
import { useState } from "react";
import { FormField } from "../../components/formField/FormField";
import type { FieldConfig } from "../../types/FormFieldTypes";
import { AiFillExclamationCircle } from "react-icons/ai";

type Values = {
  email: string;
  firstName: string;
  lastName: string;
};

const ContactDetails = () => {
  const nav = useNavigate();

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
      label: "Email Address",
      type: "text",
      required: false,
      placeholder: "Email",
    },
  ];

  const firstNameField: FieldConfig[] = [
    {
      name: "firstName",
      label: "First Name",
      type: "text",
      required: false,
      placeholder: "First name",
    },
  ];

  const lastNameField: FieldConfig[] = [
    {
      name: "lastName",
      label: "Last Name",
      type: "text",
      required: false,
      placeholder: "Last name",
    },
  ];

  const isDisabled = !values.email || !values.firstName || !values.lastName;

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
      <Span fontSize="32px" lineHeight="40px" color="black">
        Contact Details
      </Span>

      <Box>
        <FormField<Values>
          fields={emailField}
          values={values}
          setValue={setValue}
        />

        <HStack mt={2} align="center" color="#525866">
          <AiFillExclamationCircle />
          <Text fontSize="12px" lineHeight="16px" m={0}>
            We’ll ask for a confirmation later
          </Text>
        </HStack>
      </Box>
      <Flex gap={4}>
        <Flex flex={1}>
          <FormField<Values>
            fields={firstNameField}
            values={values}
            setValue={setValue}
          />
        </Flex>

        <Flex flex={1}>
          <FormField<Values>
            fields={lastNameField}
            values={values}
            setValue={setValue}
          />
        </Flex>
      </Flex>

      <SbfButton
        variant="primary"
        mt="auto"
        onClick={() => nav("/intrests")}
        isDisabled={isDisabled}
      >
        Next
      </SbfButton>
    </Flex>
  );
};

export default ContactDetails;
