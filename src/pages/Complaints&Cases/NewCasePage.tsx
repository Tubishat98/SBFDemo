import HeaderNavBar from "../../components/HeaderNavBar";
import { Text, Box, Stack, Flex } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import type { FieldConfig } from "../../types/FormFieldTypes";
import { FormField } from "../../components/formField/FormField";
import { useState } from "react";
import { LuClock3 } from "react-icons/lu";
import { SbfButton } from "../../components/SbfButton";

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
      label: "Case Type",
      type: "select",
      required: false,
      placeholder: "Please select",
      options: [
        { label: "Refund Requested", value: "1" },
        { label: "Facilities Not Clean", value: "2" },
        { label: "Other", value: "3" },
      ],
    },
  ];

  const caseDescFields: FieldConfig[] = [
    {
      name: "caseDesc",
      label: "Details",
      type: "textarea",
      required: false,
      placeholder: "Please describe your case in detail...",
    },
  ];
  const caseuploadFields: FieldConfig[] = [
    {
      name: "caseFile",
      label: "Attachment",
      type: "upload",
      required: false,
    },
  ];

  const onCaseSubmitted = () => {
    console.log("Case submitted with values:", values);
    // navigate("/case-submission-success");
    onBack();
  };

  return (
    <>
      <HeaderNavBar onBack={onBack} title="New Case" action="menu" />
      <Flex direction="column" minH="100vh">
        <Box w={"100%"} px={{ base: "20px", md: "100px" }} pb={"42px"}>
          <Text fontSize="12px" color="#161616" mb={"27px"}>
            Please select a case type and describe your case in detail. Provide
            any documents, and photos that support your claim as attachments.
          </Text>

          {/* Case type */}
          <Box mb={"24px"}>
            <FormField<Values>
              fields={caseFields}
              values={values}
              setValue={setValue}
            />

            <Stack direction={"row"} justifyItems={"center"} mt={"10px"}>
              <LuClock3 color={"#717171"} />
              <Text fontSize={"12px"} color={"#717171"}>
                {" "}
                If your case don’t fit a description provided, select “other”
              </Text>
            </Stack>
          </Box>

          {/* Details */}
          <Box mb={"24px"}>
            <FormField<Values>
              fields={caseDescFields}
              values={values}
              setValue={setValue}
            />
          </Box>

          {/* Attachment  */}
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
            Create Case
          </SbfButton>
        </Box>
      </Flex>
    </>
  );
};

export default NewCasePage;
