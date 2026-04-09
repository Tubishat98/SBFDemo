import HeaderNavBar from "../../components/HeaderNavBar";
import { Text, Box, Stack, Flex } from "@chakra-ui/react";
import { useNavigate, useSearchParams } from "react-router-dom";
import type { FieldConfig } from "../../types/FormFieldTypes";
import { FormField } from "../../components/formField/FormField";
import { useEffect, useState } from "react";
import { LuClock3 } from "react-icons/lu";
import { SbfButton } from "../../components/SbfButton";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";
import { postCreateCase, useCaseCategories, useCaseSubcategories } from "../../services/backend-requests";

type Values = {
  caseType: string;
  caseSubType: string;
  caseDesc: string;
  caseFile: File[] | undefined;
};

const NewCasePage = () => {
  document.body.style.background = "#F5F5F5";
  
  const [searchParams, _] = useSearchParams();
  const [values, setValues] = useState<Values>({
    caseType: searchParams.get("caseType") ?? "",
    caseSubType: searchParams.get("caseSubType") ?? "",
    caseDesc: searchParams.get("caseDesc") ?? "",
    caseFile: undefined,
  });
  const [loading, setLoading] = useState<boolean>(false);

  const { language, data: user, dir } = useUser();
  const t = translations[language];

  const { data: categories } = useCaseCategories();
  const { data: subCategoriesMap } = useCaseSubcategories(categories?.map(c => c.Id));

  useEffect(() => {
    const viewport = document.getElementById("pageViewport");
    if (viewport) {
      viewport.scrollTop = 0;
    }
  }, []);

  const isDisabled = !values.caseType || !values.caseSubType || !values.caseDesc;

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
      required: true,
      placeholder: t.newCase.pleaseSelect,
      options: categories?.map(c => ({ label: c.Name, value: c.Id })) ?? [],
    },
    {
      name: "caseSubType",
      label: t.newCase.caseSubType,
      type: "select",
      required: true,
      disabled: !values.caseType,
      placeholder: t.newCase.pleaseSelect,
      options: subCategoriesMap?.[values.caseType]?.map(c => ({ label: c.Name, value: c.Id })) ?? [],
    },
  ];

  const caseDescFields: FieldConfig[] = [
    {
      name: "caseDesc",
      label: t.newCase.details,
      type: "textarea",
      required: true,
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

  const onCaseSubmitted = async () => {
    console.log("Case submitted with values:", values);
    setLoading(true);
    const response = await postCreateCase({
      customerId: user?.id ?? "",
      categoryId: values.caseType,
      subCategoryId: values.caseSubType,
      description: values.caseDesc,
    });
    console.log(response);
    setLoading(false);
    onBack();
  };

  return (
    <>
      <HeaderNavBar
        onBack={onBack}
        title={t.newCase.title}
        action="menu"
        dir={dir}
      />

      <Flex direction="column" minH="100vh" dir={dir}>
        <Box w="100%" px={{ base: "20px", md: "100px" }} pb="42px">
          <Text
            fontSize="12px"
            color="#161616"
            mb="27px"
            textAlign={dir === "rtl" ? "right" : "left"}
          >
            {t.newCase.description}
          </Text>

          <Box mb="24px">
            <FormField<Values>
              fields={caseFields}
              values={values}
              setValue={setValue}
              dir={dir}
              translations={t.formField}
              disabled={loading}
            />

            <Stack
              direction="row"
              align="center"
              mt="10px"
              justify={dir === "rtl" ? "flex-end" : "flex-start"}
            >
              <LuClock3 color="#717171" />
              <Text
                fontSize="12px"
                color="#717171"
                textAlign={dir === "rtl" ? "right" : "left"}
              >
                {t.newCase.helperText}
              </Text>
            </Stack>
          </Box>

          <Box mb="24px">
            <FormField<Values>
              fields={caseDescFields}
              values={values}
              setValue={setValue}
              dir={dir}
              translations={t.formField}
              disabled={loading}
            />
          </Box>

          <FormField<Values>
            fields={caseuploadFields}
            values={values}
            setValue={setValue}
            dir={dir}
            translations={t.formField}
            disabled={loading}
          />
        </Box>

        <Box mb="72px" w="100%" px={{ base: "20px", md: "100px" }}>
          <SbfButton
            w="100%"
            variant="primary"
            mt="auto"
            onClick={onCaseSubmitted}
            isDisabled={isDisabled || loading}
            isLoading={loading}
          >
            {t.newCase.createCase}
          </SbfButton>
        </Box>
      </Flex>
    </>
  );
};

export default NewCasePage;
