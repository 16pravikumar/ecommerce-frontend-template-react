import { Box, Heading, Text, Button, VStack } from "@chakra-ui/react";
import { useState } from "react";

export default function Test() {
  const [count, setCount] = useState(0);

  return (
    <Box p={6}>
      <Heading mb={4}>Test Page</Heading>
      <Text mb={4}>This is a demo/test page for your project.</Text>

      <VStack spacing={4} align="start">
        <Text>Button clicked {count} times</Text>
        <Button colorScheme="teal" onClick={() => setCount(count + 1)}>
          Click Me
        </Button>
        <Button colorScheme="orange" onClick={() => setCount(0)}>
          Reset
        </Button>
      </VStack>
    </Box>
  );
}
