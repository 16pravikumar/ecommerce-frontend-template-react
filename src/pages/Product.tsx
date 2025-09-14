import { Box, Heading, SimpleGrid, Image, Text, Button } from "@chakra-ui/react";
import orangeball from "../assets/orangeball.png";
import yellowball from "../assets/yellowball.jpg";
import football from "../assets/football.png";
import cricketball from "../assets/cricketball.jpg";

export default function Product() {
  const products = [
    { id: 1, name: "Product 1", price: "$25", img: football },
    { id: 2, name: "Product 2", price: "$40", img: orangeball },
        { id: 3, name: "Product 3", price: "$30", img: yellowball },
    { id: 3, name: "Product 3", price: "$30", img: cricketball },
  ];

  return (
    <Box>
      <Heading mb={6}>Product Page</Heading>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
        {products.map(p => (
          <Box key={p.id} borderWidth="1px" borderRadius="md" p={4} textAlign="center">
            <Image src={p.img} alt={p.name} mb={4} borderRadius="md" />
            <Text fontWeight="bold">{p.name}</Text>
            <Text>{p.price}</Text>
            <Button mt={2} colorScheme="blue">Add to Cart</Button>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}
