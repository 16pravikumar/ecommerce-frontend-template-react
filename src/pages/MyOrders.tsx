// src/pages/MyOrders.tsx
import { Box, Heading, VStack, Text, Button, HStack, Badge } from "@chakra-ui/react";

interface Order {
  id: number;
  productName: string;
  price: string;
  status: "Pending" | "Shipped" | "Delivered";
}

const orders: Order[] = [
  { id: 1, productName: "Product 1", price: "$25", status: "Pending" },
  { id: 2, productName: "Product 2", price: "$40", status: "Shipped" },
  { id: 3, productName: "Product 3", price: "$30", status: "Delivered" },
];

export default function MyOrders() {
  return (
    <Box>
      <Heading mb={6}>My Orders</Heading>
      {orders.length === 0 ? (
        <Text>No orders found.</Text>
      ) : (
        <VStack spacing={4} align="stretch">
          {orders.map(order => (
            <Box key={order.id} p={4} borderWidth="1px" borderRadius="md">
              <HStack justify="space-between">
                <Text fontWeight="bold">{order.productName}</Text>
                <Badge colorScheme={
                  order.status === "Pending" ? "yellow" :
                  order.status === "Shipped" ? "blue" :
                  "green"
                }>
                  {order.status}
                </Badge>
              </HStack>
              <Text mt={2}>{order.price}</Text>
              <Button mt={2} colorScheme="red" size="sm">
                Cancel Order
              </Button>
            </Box>
          ))}
        </VStack>
      )}
    </Box>
  );
}
