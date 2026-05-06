import { Button, VStack, Image, Text, Box } from '@chakra-ui/react'

const Card = ({ amount, img, checkoutHandler }) => {
  return (
    <Box
      bg="white"
      p={5}
      borderRadius="xl"
      boxShadow="lg"
      textAlign="center"
      transition="0.3s"
      _hover={{ transform: "scale(1.05)", boxShadow: "2xl" }}
    >
      <VStack spacing={4}>
        <Image 
          src={img} 
          boxSize="300px" 
          objectFit="cover" 
          borderRadius="lg"
        />
        <Text fontSize="xl" fontWeight="bold">
          ₹{amount}
        </Text>
     <Button colorScheme="teal" onClick={() => checkoutHandler(amount)}> Buy Now
        </Button>
      </VStack>
    </Box>
  )
}

export default Card