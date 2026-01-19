import { Avatar, Box, HStack, Text } from "@chakra-ui/react";

const UserBadgeItem = ({ user, handleFunction, admin }) => {
  return (
    <Box
      px={2}
      py={1}
      borderRadius="lg"
      m={1}
      mb={2}
      variant="solid"
      fontSize={12}
      background="purple.100"
      cursor="pointer"
      onClick={handleFunction}
    >
      <HStack spacing={2}>
        <Avatar size="sm" name={user.name} src={user.pic} />
        <Text>{user.name}</Text>
        {admin === user._id && <Text fontSize="xs">(Admin)</Text>}
      </HStack>
    </Box>
  );
};

export default UserBadgeItem;
