import { Box, Heading, Text, VStack, Avatar } from "@chakra-ui/react";

export default function Profile() {
  return (
    <Box>
      <Heading mb={6}>Profile Page</Heading>
      <VStack spacing={4} align="start">
        <Avatar name="Praveen Kumar" size="xl" />
        <Text><strong>Name:</strong> Praveen Kumar</Text>
        <Text><strong>Email:</strong> praveen@example.com</Text>
        <Text><strong>Phone:</strong> +91 9876543210</Text>
      </VStack>
    </Box>
  );
}
