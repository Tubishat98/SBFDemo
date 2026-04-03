import { HStack, IconButton, SkeletonText, Text } from "@chakra-ui/react";
import { LuChevronLeft, LuEllipsisVertical, LuPlus } from "react-icons/lu";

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
            <LuChevronLeft />
          </IconButton>
        )}

        <SkeletonText noOfLines={1} loading={!title} width="200px" height="25px">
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
        </SkeletonText>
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
