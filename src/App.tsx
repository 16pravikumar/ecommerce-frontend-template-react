import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Box, Flex, Button } from "@chakra-ui/react";
import Product from "./pages/Product";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import MyOrders from "./pages/MyOrders";
import Test from "./pages/Test";

export default function App() {
  return (
    <Router>
      <Box p={4}>
        <Flex gap={4} mb={6}>
          <Button as={Link} to="/product" colorScheme="blue">Product</Button>
          <Button as={Link} to="/cart" colorScheme="orange">Cart</Button>
          <Button as={Link} to="/myorders" colorScheme="yellow">My Orders</Button>
          <Button as={Link} to="/profile" colorScheme="purple">Profile</Button>
          <Button as={Link} to="/test" colorScheme="pink">Test-Page</Button>
          <Button as={Link} to="/login" colorScheme="teal">Login</Button>
        </Flex>

        <Routes>
          <Route path="/product" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
            <Route path="/myOrders" element={<MyOrders />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/test" element={<Test />} />
          <Route path="/login" element={<Login />} />
        
         
        </Routes>
      </Box>
    </Router>
  );
}
