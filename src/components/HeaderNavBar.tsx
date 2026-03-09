import { HStack } from "@chakra-ui/react";
import { IconButton } from "@chakra-ui/react";
import { Text } from "@chakra-ui/react";
import { LuChevronLeft, LuEllipsisVertical, LuPlus } from "react-icons/lu";

interface HeaderNavBarProps {
  onBack?: () => void;
  title?: string;
  action?: "add" | "menu";
  onAdd?: () => void;
  mb?: string;
}

const HeaderNavBar = (props: HeaderNavBarProps) => {
  const { onBack, title = "", action = "", onAdd ,mb='32px'} = props;

  return (
    <HStack w={"100%"} justifyContent={"space-between"} pt={"60px"} px='12px' mb={mb}>
      <HStack w={"100%"}>
        {onBack && (
          <IconButton
            aria-label="Call support"
            variant={"ghost"}
            onClick={onBack}
          >
            <LuChevronLeft />
          </IconButton>
        )}

        <Text textAlign={"start"} fontWeight={"590"} fontSize={"20px"} ps={onBack ? "0" : "8px"}>
          {title}
        </Text>
      </HStack>

      <IconButton aria-label="Call support" variant={"ghost"}>
        {action == "add" ? <LuPlus onClick={onAdd} /> : <LuEllipsisVertical />}
      </IconButton>
    </HStack>
  );
};

export default HeaderNavBar;
