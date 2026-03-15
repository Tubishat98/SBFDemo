import HeaderNavBar from "../../components/HeaderNavBar";
import { Text, Box, Stack, Flex } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import type { FieldConfig } from "../../types/FormFieldTypes";
import { FormField } from "../../components/formField/FormField";
import { useState } from "react";
import { LuClock3 } from "react-icons/lu";
import { SbfButton } from "../../components/SbfButton";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";

type Values = {
  caseType: string;
  caseDesc: string;
  caseFile: File[] | undefined;
};

const NewCasePage = () => {
  const [values, setValues] = useState<Values>({
    caseType: "",
    caseDesc: "",
    caseFile: undefined,
  });

  const { language } = useUser();
  const t = translations[language];

  const isDisabled = !values.caseType || !values.caseDesc;

  const setValue = <K extends keyof Values>(name: K, value: Values[K]) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const navigate = useNavigate();

  const onBack = () => {
    navigate("/complaints-and-cases");
  };

  const caseFields: FieldConfig[] = [
    {
      name: "caseType",
      label: t.newCase.caseType,
      type: "select",
      required: false,
      placeholder: t.newCase.pleaseSelect,
      options: [
        { label: t.newCase.refundRequested, value: "1" },
        { label: t.newCase.facilitiesNotClean, value: "2" },
        { label: t.newCase.other, value: "3" },
      ],
    },
  ];

  const caseDescFields: FieldConfig[] = [
    {
      name: "caseDesc",
      label: t.newCase.details,
      type: "textarea",
      required: false,
      placeholder: t.newCase.detailsPlaceholder,
    },
  ];

  const caseuploadFields: FieldConfig[] = [
    {
      name: "caseFile",
      label: t.newCase.attachment,
      type: "upload",
      required: false,
    },
  ];

  const onCaseSubmitted = () => {
    console.log("Case submitted with values:", values);
    onBack();
  };

  return (
    <>
      <HeaderNavBar onBack={onBack} title={t.newCase.title} action="menu" />

      <Flex direction="column" minH="100vh">
        <Box w={"100%"} px={{ base: "20px", md: "100px" }} pb={"42px"}>
          <Text fontSize="12px" color="#161616" mb={"27px"}>
            {t.newCase.description}
          </Text>

          <Box mb={"24px"}>
            <FormField<Values>
              fields={caseFields}
              values={values}
              setValue={setValue}
            />

            <Stack direction={"row"} justifyItems={"center"} mt={"10px"}>
              <LuClock3 color={"#717171"} />
              <Text fontSize={"12px"} color={"#717171"}>
                {t.newCase.helperText}
              </Text>
            </Stack>
          </Box>

          <Box mb={"24px"}>
            <FormField<Values>
              fields={caseDescFields}
              values={values}
              setValue={setValue}
            />
          </Box>

          <FormField<Values>
            fields={caseuploadFields}
            values={values}
            setValue={setValue}
          />
        </Box>

        <Box mb={"72px"} w={"100%"} px={{ base: "20px", md: "100px" }}>
          <SbfButton
            w={"100%"}
            variant="primary"
            mt="auto"
            onClick={onCaseSubmitted}
            isDisabled={isDisabled}
          >
            {t.newCase.createCase}
          </SbfButton>
        </Box>
      </Flex>
    </>
  );
};

export default NewCasePage;
