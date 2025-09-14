import { Box, Heading, Text, VStack, Button } from "@chakra-ui/react";

export default function Cart() {
  const cartItems = [
    { id: 1, name: "Product 1", price: "$25" },
    { id: 2, name: "Product 2", price: "$40" },
  ];

  return (
    <Box>
      <Heading mb={6}>Cart Page</Heading>
      {cartItems.length === 0 ? (
        <Text>Your cart is empty.</Text>
      ) : (
        <VStack spacing={4} align="stretch">
          {cartItems.map(item => (
            <Box key={item.id} borderWidth="1px" p={4} borderRadius="md">
              <Text fontWeight="bold">{item.name}</Text>
              <Text>{item.price}</Text>
              <Button mt={2} colorScheme="red" size="sm">Remove</Button>
            </Box>
          ))}
        </VStack>
      )}
    </Box>
  );
}
