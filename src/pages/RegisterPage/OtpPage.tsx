import {
  Box,
  Flex,
  HStack,
  IconButton,
  Input,
  Span,
  Text,
} from "@chakra-ui/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoArrowLeft } from "react-icons/go";
import { useUser } from "../../context/UserContext";
import { translations } from "../../locales";

const OTP_LENGTH = 6;
const START_SECONDS = 30;

const OtpPage = () => {
  const nav = useNavigate();
  const { language, isRTL } = useUser();
  const t = translations[language];

  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [secondsLeft, setSecondsLeft] = useState<number>(START_SECONDS);

  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const code = useMemo(() => otp.join(""), [otp]);
  const isComplete = code.length === OTP_LENGTH && !otp.includes("");

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);

    return () => window.clearInterval(id);
  }, [secondsLeft]);

  const focusIndex = (i: number) => {
    inputsRef.current[i]?.focus();
    inputsRef.current[i]?.select?.();
  };

  const handleChange = (index: number, value: string) => {
    const digitsOnly = value.replace(/\D/g, "");
    if (!digitsOnly) {
      setOtp((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      return;
    }

    setOtp((prev) => {
      const next = [...prev];
      const chars = digitsOnly.slice(0, OTP_LENGTH - index).split("");
      for (let i = 0; i < chars.length; i++) {
        next[index + i] = chars[i];
      }
      return next;
    });

    const nextIndex = Math.min(index + digitsOnly.length, OTP_LENGTH - 1);
    focusIndex(nextIndex);
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        setOtp((prev) => {
          const next = [...prev];
          next[index] = "";
          return next;
        });
      } else if (index > 0) {
        setOtp((prev) => {
          const next = [...prev];
          next[index - 1] = "";
          return next;
        });
        focusIndex(index - 1);
      }
    }

    if (e.key === "ArrowLeft" && index > 0) focusIndex(index - 1);
    if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) focusIndex(index + 1);
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!pasted) return;

    const next = pasted.split("");
    setOtp((prev) => {
      const arr = [...prev];
      for (let i = 0; i < OTP_LENGTH; i++) arr[i] = next[i] ?? "";
      return arr;
    });

    focusIndex(Math.min(pasted.length, OTP_LENGTH) - 1);
  };

  const mmss = (s: number) => `0:${String(s).padStart(2, "0")}`;

  useEffect(() => {
    if (!isComplete) return;
    nav("/name");
  }, [isComplete, nav]);

  return (
    <Flex
      direction="column"
      minH="100dvh"
      pt="calc(env(safe-area-inset-top, 0px) + 50px)"
      pb="calc(env(safe-area-inset-bottom,0px) + 20px)"
      pl={"32px"}
      pr={"32px"}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <Flex align="center" mb={6}>
        <IconButton
          aria-label={t.otpPage.goBack}
          variant="ghost"
          onClick={() => nav(-1)}
          mr={2}
        >
          <GoArrowLeft />
        </IconButton>
      </Flex>

      <Span fontSize="24px" fontWeight="600">
        {t.otpPage.title}
      </Span>

      <Span color="gray.600" mt={2}>
        {t.otpPage.codeSentTo}
      </Span>

      <Box mt={10}>
        <HStack gap={3} justify="center">
          {otp.map((val, i) => (
            <Input
              key={i}
              ref={(el) => {
                inputsRef.current[i] = el;
              }}
              value={val}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={handlePaste}
              inputMode="numeric"
              autoComplete="one-time-code"
              textAlign="center"
              fontSize="20px"
              h="56px"
              w="48px"
              borderRadius="12px"
              maxLength={OTP_LENGTH}
              _active={{ borderColor: "#FB3748", color: "#FB3748" }}
              _focus={{ borderColor: "#FB3748", color: "#FB3748" }}
            />
          ))}
        </HStack>

        <Text mt={4} color="gray.600" fontSize="sm">
          {secondsLeft > 0
            ? `${t.otpPage.resendIn} ${mmss(secondsLeft)}`
            : t.otpPage.canResendNow}
        </Text>

        <Text mt={10} color="black" fontSize="lg">
          {t.otpPage.alreadyHaveAccount}
        </Text>

        <Text
          color={"#0052CC"}
          fontSize={"18px"}
          lineHeight={"24px"}
          pt={3}
          cursor="pointer"
        >
          {t.otpPage.login}
        </Text>
      </Box>
    </Flex>
  );
};

export default OtpPage;
