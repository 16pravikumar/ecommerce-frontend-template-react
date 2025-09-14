import { Box, Button, Input, Heading } from "@chakra-ui/react";

export default function Login() {
  return (
    <Box p={6} maxW="sm" mx="auto" mt={20} boxShadow="md" borderRadius="md">
      <Heading mb={6}>Login</Heading>
      <Input placeholder="Email" mb={4} />
      <Input placeholder="Password" type="password" mb={4} />
      <Button colorScheme="teal" width="full">Login</Button>
    </Box>
  );
}
