import React, { useState } from "react";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  Grid,
  Divider,
  Box,
} from "@mui/material";
import { ORDER } from "../../redux/apis";
import { axiosAuthInstance } from "../../redux/axiosInstance";

const OrderSummary = () => {
  const [loading, setLoading] = useState(false);
  const [orderResponse, setOrderResponse] = useState(null);

  const handleConfirmOrder = async () => {
    setLoading(true);
    var token = localStorage.getItem("token");
    var id = localStorage.getItem("customerId");
    const orderData = {
      orderId: 0,
      orderCode: 0,
      customerId: id,
      shippingAddressId: 2,
      billingAddressId: 3,
      orderDate: new Date().toISOString(),
      totalAmount: 12569.0,
      orderStatus: "PENDING",
      paymentStatus: "PENDING",
      orderItems: [
        {
          orderItemId: 0,
          product: {
            productId: 11,
            productName: "HD Surveillance Camera",
            salePrice: 10651.0,
          },
          quantity: 1,
          unitPrice: 10651.0,
          totalPrice: 10651.0,
        },
      ],
    };

    try {
      const response: any = await axiosAuthInstance.post(ORDER, orderData);
      if (response) {
        setOrderResponse(response);
      } else {
        console.error("Failed to create order");
      }
    } catch (error) {
      console.error("Error creating order:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card sx={{ mb: 4 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          <strong>Your Order</strong>
        </Typography>
        <Box display="flex" justifyContent="space-between">
          <Typography>Total Price</Typography>
          <Typography>
            $10,651.00
            {/* ${orderResponse.totalPrice.toFixed(2)} */}
          </Typography>
        </Box>
        <Box display="flex" justifyContent="space-between">
          <Typography>Total GST</Typography>
          <Typography>$1,918.00</Typography>
        </Box>
        <Box display="flex" justifyContent="space-between">
          <Typography>Total Shipping</Typography>
          <Typography>$0.00</Typography>
        </Box>
        <Box display="flex" justifyContent="space-between">
          <Typography>Total Coupon Discount</Typography>
          <Typography>$0.00</Typography>
        </Box>
        <Divider sx={{ my: 2 }} />
        <Box display="flex" justifyContent="space-between">
          <Typography variant="h6">Total</Typography>
          <Typography variant="h6">
            $12,569.00
            {/* ${orderResponse.totalAmount.toFixed(2)} */}
          </Typography>
        </Box>
        <Button
          fullWidth
          variant="contained"
          color="primary"
          sx={{ mt: 2 }}
          onClick={handleConfirmOrder}
          disabled={loading}
        >
          {loading ? "Processing..." : "Confirm Your Order"}
        </Button>
      </CardContent>
    </Card>
  );
};

const EssentialCombo = () => {
  return (
    <Card sx={{ mb: 4 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Essential Combo
        </Typography>
        <FormControlLabel
          control={<Checkbox defaultChecked />}
          label="8MP Outdoor AI Surveillance Camera"
        />
        <FormControlLabel
          control={<Checkbox defaultChecked />}
          label="Professional Installation Service"
        />
        <FormControlLabel control={<Checkbox />} label="DIY Installation Kit" />
        <FormControlLabel
          control={<Checkbox />}
          label="Extended Warranty And Support Package"
        />
        <FormControlLabel
          control={<Checkbox />}
          label="Weatherproofing And Protection Combo"
        />
      </CardContent>
    </Card>
  );
};

const InstallationServices = () => {
  return (
    <Card sx={{ mb: 4 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Installation Services
        </Typography>
        <FormControlLabel
          control={<Checkbox />}
          label="Basic Installation Package $899.00"
        />
        <Typography variant="body2" color="textSecondary">
          View Details
        </Typography>
        <FormControlLabel
          control={<Checkbox />}
          label="Advanced Installation Package $1199.00"
        />
        <Typography variant="body2" color="textSecondary">
          View Details
        </Typography>
        <FormControlLabel
          control={<Checkbox />}
          label="Custom Installation Services $1699.00"
        />
        <Typography variant="body2" color="textSecondary">
          View Details
        </Typography>
      </CardContent>
    </Card>
  );
};

const CouponCodeSection = () => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          1 Exciting Offers Are Waiting For You!
        </Typography>
        <Box display="flex" alignItems="center" mb={2}>
          <TextField
            label="Enter Coupon Code"
            variant="outlined"
            size="small"
            fullWidth
          />
          <Button variant="contained" color="primary" sx={{ ml: 2 }}>
            Apply
          </Button>
        </Box>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography>Available Coupons</Typography>
          <Button variant="contained" color="success">
            Click Here to Apply the Code
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

const YourOrder: React.FC = () => {
  return (
    <Container sx={{ py: 4 }} maxWidth={false}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <OrderSummary />
        </Grid>
        <Grid item xs={12} md={6}>
          <EssentialCombo />
        </Grid>
        <Grid item xs={12} md={6}>
          <InstallationServices />
        </Grid>
        <Grid item xs={12} md={6}>
          <CouponCodeSection />
        </Grid>
      </Grid>
    </Container>
  );
};

export default YourOrder;
