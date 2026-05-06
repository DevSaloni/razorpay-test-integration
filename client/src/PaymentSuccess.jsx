import React from 'react'
import { Box, Heading, VStack, Text } from "@chakra-ui/react";
import { useSearchParams } from "react-router-dom";

const PaymentSuccess = () => {

  const [searchParams] = useSearchParams();
  const referenceNo = searchParams.get("reference");

  return (
    <Box>
      <VStack h="100vh" justifyContent="center" alignItems="center">
        <Heading textTransform={'uppercase'}>
          Payment successful!
        </Heading>

        <Text>
          Reference No : <strong>{referenceNo}</strong>
        </Text>
      </VStack>
    </Box>
  )
}

export default PaymentSuccess;