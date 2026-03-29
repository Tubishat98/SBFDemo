import {
  Box,
  Flex,
  HStack,
  Image,
  Separator,
  Text,
  Link,
} from "@chakra-ui/react";
import { useState } from "react";
import { SbfButton } from "../../components/SbfButton";
import { FormField } from "../../components/formField/FormField";
import type { FieldConfig } from "../../types/FormFieldTypes";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";

type Values = {
  phone: string;
};

const LetsGetStarted = () => {
  const navigate = useNavigate();
  const { language, isRTL } = useUser();
  const t = translations[language];
  const dir = isRTL ? "rtl" : "ltr";

  const [values, setValues] = useState<Values>({ phone: "" });

  const setValue = <K extends keyof Values>(name: K, value: Values[K]) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const digits = values.phone.replace(/[^\d]/g, "");
  const isEmpty = digits.length === 0;

  const fields: FieldConfig[] = [
    {
      name: "phone",
      label: "",
      type: "phone",
      required: false,
      defaultCountry: "sa",
      placeholder: t.letsGetStarted.phonePlaceholder,
    },
  ];

  return (
    <Flex
      direction="column"
      minH="100dvh"
      pt="calc(env(safe-area-inset-top, 0px) + 50px)"
      pb="calc(env(safe-area-inset-bottom,0px) + 20px)"
      pl="32px"
      pr="32px"
      dir={dir}
    >
      <Flex justify="center">
        <Image
          src="splash.png"
          alt="Splash"
          maxW="180px"
          w="60%"
          objectFit="contain"
        />
      </Flex>

      <Text
        fontSize="32px"
        textAlign="center"
        pt={8}
        color="#2E2E2E"
        fontWeight="500"
      >
        {t.letsGetStarted.title}
      </Text>

      <Box pt={5} pb={5}>
        <FormField<Values>
          fields={fields}
          values={values}
          setValue={setValue}
          dir={dir}
          translations={t.formField}
        />
      </Box>

      <SbfButton
        variant="primary"
        size="lg"
        isDisabled={isEmpty}
        onClick={() => navigate("/otp")}
      >
        {t.letsGetStarted.continue}
      </SbfButton>

      <HStack pt={5} pb={5}>
        <Separator flex="1" borderColor="#E1E4EA" />
        <Text flexShrink="0" color="#717784" fontSize="11px">
          {t.letsGetStarted.or}
        </Text>
        <Separator flex="1" borderColor="#E1E4EA" />
      </HStack>

      <Flex flexDir="column" gap={3}>
        <SbfButton variant="secondary" justify="start" size="md">
          {t.letsGetStarted.continueWithNationalId}
        </SbfButton>

        <SbfButton
          variant="secondary"
          justify="start"
          size="md"
          leftIcon={<FcGoogle />}
        >
          {t.letsGetStarted.continueWithGoogle}
        </SbfButton>

        <SbfButton
          variant="secondary"
          justify="start"
          size="md"
          leftIcon={<FaApple />}
        >
          {t.letsGetStarted.continueWithApple}
        </SbfButton>
      </Flex>

      <Flex
        flexDir="column"
        gap={2}
        justifyContent="center"
        align="center"
        pt={10}
      >
        <Text color="#161616" fontSize="20px" lineHeight="20px">
          {t.letsGetStarted.alreadyHaveAccount}
        </Text>
        <Text
          color="#0052CC"
          fontSize="18px"
          lineHeight="24px"
          onClick={() => navigate("/home")}
          cursor="pointer"
        >
          {t.letsGetStarted.login}
        </Text>
      </Flex>

      <Box mt="auto" pt={8}>
        <Text
          fontSize="12px"
          color="#525866"
          textAlign="center"
          lineHeight="16px"
          fontWeight="400"
        >
          {t.letsGetStarted.termsPrefix}{" "}
          <Link
            href="/consumer-terms"
            color="blue.600"
            textDecoration="underline"
          >
            {t.letsGetStarted.consumerTerms}
          </Link>{" "}
          {t.letsGetStarted.and}{" "}
          <Link
            href="/usage-policy"
            color="blue.600"
            textDecoration="underline"
          >
            {t.letsGetStarted.usagePolicy}
          </Link>
          , {t.letsGetStarted.acknowledge}{" "}
          <Link
            href="/privacy-policy"
            color="blue.600"
            textDecoration="underline"
          >
            {t.letsGetStarted.privacyPolicy}
          </Link>
          .
        </Text>
      </Box>
    </Flex>
  );
};

export default LetsGetStarted;
