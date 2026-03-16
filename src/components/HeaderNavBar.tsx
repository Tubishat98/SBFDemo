import { HStack, IconButton, Text } from "@chakra-ui/react";
import {
  LuChevronLeft,
  LuChevronRight,
  LuEllipsisVertical,
  LuPlus,
} from "react-icons/lu";

interface HeaderNavBarProps {
  onBack?: () => void;
  title?: string;
  action?: "add" | "menu";
  onAdd?: () => void;
  mb?: string;
  dir?: "ltr" | "rtl";
}

const HeaderNavBar = ({
  onBack,
  title = "",
  action = "menu",
  onAdd,
  mb = "32px",
  dir = "ltr",
}: HeaderNavBarProps) => {
  const isRTL = dir === "rtl";

  return (
    <HStack
      w="100%"
      justifyContent="space-between"
      pt="60px"
      px="12px"
      mb={mb}
      dir={dir}
    >
      <HStack w="100%" flexDirection={isRTL ? "row-reverse" : "row"}>
        {onBack && (
          <IconButton aria-label="Go back" variant="ghost" onClick={onBack}>
            {isRTL ? <LuChevronRight /> : <LuChevronLeft />}
          </IconButton>
        )}

        <Text
          textAlign={isRTL ? "right" : "start"}
          fontWeight="590"
          fontSize="20px"
          ps={onBack ? "0" : "8px"}
          pe={onBack ? "0" : "8px"}
          w="100%"
        >
          {title}
        </Text>
      </HStack>

      <IconButton
        aria-label={action === "add" ? "Add item" : "Open menu"}
        variant="ghost"
        onClick={action === "add" ? onAdd : undefined}
      >
        {action === "add" ? <LuPlus /> : <LuEllipsisVertical />}
      </IconButton>
    </HStack>
  );
};

export default HeaderNavBar;
