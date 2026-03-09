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

type Values = {
  phone: string;
};
const LetsGetStarted = () => {
  const navigate = useNavigate();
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
      placeholder: "Enter phone number",
    },
  ];

  return (
    <Flex
      direction="column"
      minH="100vh"
      pt="calc(env(safe-area-inset-top))"
      pb="calc(env(safe-area-inset-bottom))"
      pl={"32px"}
      pr={"32px"}
    >
      {" "}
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
        fontSize={"32px"}
        textAlign={"center"}
        pt={8}
        color={"#2E2E2E"}
        fontWeight={"500"}
      >
        Let's Get Started
      </Text>
      <Box pt={5} pb={5}>
        <FormField<Values>
          fields={fields}
          values={values}
          setValue={setValue}
        />
      </Box>
      <SbfButton
        variant={"primary"}
        size={"lg"}
        isDisabled={isEmpty}
        onClick={() => navigate("/otp")}
      >
        Continue
      </SbfButton>
      <HStack pt={5} pb={5}>
        <Separator flex="1" borderColor={"#E1E4EA"} />
        <Text flexShrink="0" color={"#717784"} fontSize={"11px"}>
          OR
        </Text>
        <Separator flex="1" borderColor={"#E1E4EA"} />
      </HStack>
      <Flex flexDir={"column"} gap={3}>
        <SbfButton variant={"secondary"} justify={"start"} size={"md"}>
          Continue with National Id
        </SbfButton>
        <SbfButton
          variant={"secondary"}
          justify={"start"}
          size={"md"}
          leftIcon={<FcGoogle />}
        >
          Continue with Google
        </SbfButton>
        <SbfButton
          variant={"secondary"}
          justify={"start"}
          size={"md"}
          leftIcon={<FaApple />}
        >
          Continue with Apple
        </SbfButton>
      </Flex>
      <Flex
        flexDir={"column"}
        gap={2}
        justifyContent={"center"}
        align={"center"}
        pt={10}
      >
        <Text color={"#161616"} fontSize={"20px"} lineHeight={"20px"}>
          Do you already have an account?
        </Text>
        <Text
          color={"#0052CC"}
          fontSize={"18px"}
          lineHeight={"24px"}
          onClick={() => navigate("/home")}
        >
          Login
        </Text>
      </Flex>
      <Box mt="auto" pt={8}>
        <Text
          fontSize="12px"
          color="#525866"
          textAlign="center"
          lineHeight={"16px"}
          fontWeight={"400"}
        >
          By continuing, you agree to &Again’s{" "}
          <Link
            href="/consumer-terms"
            color="blue.600"
            textDecoration="underline"
          >
            Consumer Terms
          </Link>{" "}
          and{" "}
          <Link
            href="/usage-policy"
            color="blue.600"
            textDecoration="underline"
          >
            Usage Policy
          </Link>
          , and acknowledge their{" "}
          <Link
            href="/privacy-policy"
            color="blue.600"
            textDecoration="underline"
          >
            Privacy Policy
          </Link>
          .
        </Text>
      </Box>
    </Flex>
  );
};

export default LetsGetStarted;
