import {
  Box,
  Button,
  CloseButton,
  Drawer,
  Flex,
  Input,
  Portal,
  Text,
} from "@chakra-ui/react";
import { useMemo, useState } from "react";
import {
  usePhoneInput,
  type CountryIso2,
  type ParsedCountry,
} from "react-international-phone";
import rawCountries from "./countries.json";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";

type Props = {
  value: string;
  onChange: (value: string) => void;
  defaultCountry?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizeStyles = {
  sm: { h: 44, radius: 12, font: 14, padX: 12 },
  md: { h: 48, radius: 12, font: 16, padX: 14 },
  lg: { h: 56, radius: 14, font: 18, padX: 16 },
} as const;

type RawCountry = {
  name: string;
  flag: string;
  code: string;
  dial_code: string;
};

type CountryUI = {
  name: string;
  flag: string;
  iso2: CountryIso2;
  dialCode: string;
};

function toUiCountries(input: readonly RawCountry[]): CountryUI[] {
  return input
    .map((c) => {
      const iso2 = c.code.toLowerCase() as CountryIso2;
      return {
        name: c.name,
        flag: c.flag,
        iso2,
        dialCode: c.dial_code.replace("+", "").trim(),
      };
    })
    .filter((c) => c.dialCode.length > 0);
}

export function PhoneField({
  value,
  onChange,
  defaultCountry = "jo",
  disabled,
  size = "md",
}: Props) {
  const s = sizeStyles[size];
  const { language, isRTL } = useUser();
  const t = translations[language];

  const uiCountries = useMemo(
    () => toUiCountries(rawCountries as readonly RawCountry[]),
    [],
  );

  const flagByIso2 = useMemo(() => {
    const map = new Map<CountryIso2, string>();
    uiCountries.forEach((c) => map.set(c.iso2, c.flag));
    return map;
  }, [uiCountries]);

  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase().replace("+", "");
    if (!q) return uiCountries;

    return uiCountries.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dialCode.includes(q) ||
        c.iso2.includes(q as CountryIso2),
    );
  }, [search, uiCountries]);

  const { inputValue, country, setCountry, handlePhoneValueChange, inputRef } =
    usePhoneInput({
      defaultCountry: defaultCountry.toLowerCase() as CountryIso2,
      value,
      onChange: (data: {
        phone: string;
        inputValue: string;
        country: ParsedCountry;
      }) => {
        const digits = data.inputValue.replace(/[^\d]/g, "");
        onChange(digits.length === 0 ? "" : data.phone);
      },
      disableCountryGuess: true,
      disableDialCodeAndPrefix: true,
      forceDialCode: false,
    });

  const currentFlag = flagByIso2.get(country.iso2) ?? "🏳️";

  return (
    <Box w="full" dir={isRTL ? "rtl" : "ltr"}>
      <Flex
        w="full"
        align="center"
        border="1px solid"
        borderColor="#E1E4EA"
        borderRadius={`${s.radius}px`}
        overflow="hidden"
        bg="white"
        direction={isRTL ? "rtl" : "ltr"}
      >
        <CountryDrawer
          disabled={disabled}
          flag={currentFlag}
          dialCode={country.dialCode}
          search={search}
          setSearch={setSearch}
          countries={filtered}
          onPick={(iso2) => setCountry(iso2, { focusOnInput: true })}
          hPx={s.h}
          padXPx={s.padX}
          fontPx={s.font}
          isRTL={isRTL}
          title={t.phoneField.selectCountry}
          searchPlaceholder={t.phoneField.searchByCountryOrCode}
        />

        <Box w="1px" alignSelf="stretch" bg="#E1E4EA" />

        <Input
          ref={inputRef}
          value={inputValue}
          onChange={handlePhoneValueChange}
          disabled={disabled}
          h={`${s.h}px`}
          border="0"
          outline="none"
          fontSize={`${s.font}px`}
          px={`${s.padX}px`}
          placeholder={t.phoneField.phoneNumberPlaceholder}
          _focusVisible={{ boxShadow: "none" }}
          textAlign={isRTL ? "right" : "left"}
          dir={isRTL ? "rtl" : "ltr"}
        />
      </Flex>
    </Box>
  );
}

function CountryDrawer({
  disabled,
  flag,
  dialCode,
  search,
  setSearch,
  countries,
  onPick,
  hPx,
  padXPx,
  fontPx,
  isRTL,
  title,
  searchPlaceholder,
}: {
  disabled?: boolean;
  flag: string;
  dialCode: string;
  search: string;
  setSearch: (v: string) => void;
  countries: readonly CountryUI[];
  onPick: (iso2: CountryIso2) => void;
  hPx: number;
  padXPx: number;
  fontPx: number;
  isRTL: boolean;
  title: string;
  searchPlaceholder: string;
}) {
  return (
    <Drawer.Root placement="bottom">
      <Drawer.Trigger asChild>
        <Button
          variant="ghost"
          disabled={disabled}
          h={`${hPx}px`}
          px={`${padXPx}px`}
          borderRadius="0"
          display="flex"
          alignItems="center"
          gap={2}
          _hover={{ bg: "transparent" }}
          _active={{ bg: "transparent" }}
          flexDirection={isRTL ? "row-reverse" : "row"}
        >
          <Text fontSize="lg" lineHeight="1">
            {flag}
          </Text>
          <Text fontSize={`${fontPx}px`} fontWeight="600" color="#2E2E2E">
            +{dialCode}
          </Text>
        </Button>
      </Drawer.Trigger>

      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content roundedTop="l3" dir={isRTL ? "rtl" : "ltr"}>
            <Drawer.Header>
              <Drawer.Title textAlign={isRTL ? "right" : "left"}>
                {title}
              </Drawer.Title>
            </Drawer.Header>

            <Drawer.Body>
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={searchPlaceholder}
                mb={4}
                textAlign={isRTL ? "right" : "left"}
                dir={isRTL ? "rtl" : "ltr"}
              />

              <Flex direction="column" gap={1}>
                {countries.map((c) => (
                  <Drawer.ActionTrigger asChild key={c.iso2}>
                    <Button
                      variant="ghost"
                      justifyContent="space-between"
                      w="full"
                      onClick={() => onPick(c.iso2)}
                    >
                      <Flex
                        align="center"
                        gap={3}
                        flexDirection={isRTL ? "row-reverse" : "row"}
                      >
                        <Text fontSize="lg">{c.flag}</Text>
                        <Text fontWeight="600">{c.name}</Text>
                      </Flex>
                      <Text color="gray.500">+{c.dialCode}</Text>
                    </Button>
                  </Drawer.ActionTrigger>
                ))}
              </Flex>
            </Drawer.Body>

            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
}
