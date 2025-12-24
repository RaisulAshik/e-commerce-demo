import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Divider,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
  Checkbox,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";
import { useNavigate } from "react-router-dom";

const HEIGHT = window.innerHeight;
const WIDTH = window.innerWidth;

const ConfirmOrder1: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<any[]>([
    {
      productName: "CCTV Camera Model A",
      quantity: 1,
      price: 1500,
      total: 1500,
    },
    {
      productName: "CCTV Camera Model B",
      quantity: 2,
      price: 1200,
      total: 2400,
    },
    {
      productName: "CCTV Camera Model C",
      quantity: 1,
      price: 2000,
      total: 2000,
    },
  ]);
  const [paymentMethod, setPaymentMethod] = useState("Credit Card");

  const handlePlaceOrder = () => {
    // navigate("/afterpurchase");
  };

  return (
    <>
      <Header />
      <Box
        sx={{
          width: "80%", // Make the box take 80% of the screen width
          margin: "150 auto", // Center the box
          padding: 4,
        }}
      >
        <Typography variant="h4" textAlign="center" mb={4}>
          Confirm Order
        </Typography>

        {/* Order Summary */}
        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6">Order Summary</Typography>
          <Divider sx={{ my: 2 }} />
          {data.map((order, index) => (
            <Grid container key={index} spacing={2} mb={2}>
              <Grid item xs={8}>
                <Typography>{order.productName}</Typography>
                <Typography>Qty: {order.quantity}</Typography>
                <Typography color="textSecondary">${order.price}</Typography>
              </Grid>
              <Grid item xs={4} textAlign="right">
                <Typography variant="body1" fontWeight="bold">
                  ${order.total}
                </Typography>
              </Grid>
            </Grid>
          ))}
        </Paper>

        {/* Shipping Address Selection */}
        <Accordion style={{ marginTop: (HEIGHT * 4) / 100, borderRadius: 10 }}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            style={{ padding: (WIDTH * 1) / 100 }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12} md={12} style={{ display: "flex" }}>
                <img src={require("../../../assets/maps.png")} alt="Map" />
                <Typography variant="h5" style={{ marginLeft: "20px" }}>
                  Shipping Address
                </Typography>
              </Grid>
              <Grid item xs={12} md={12}>
                <Typography variant="body2" style={{ marginLeft: "50px" }}>
                  Select Your Shipping Address
                </Typography>
              </Grid>
            </Grid>
          </AccordionSummary>
          <AccordionDetails>
            <Box sx={{ p: WIDTH < 400 ? 0 : 5 }}>
              <RadioGroup defaultValue="address1">
                <Box
                  sx={{
                    mb: 2,
                    p: 2,
                    border: "1px solid #ccc",
                    borderRadius: 1,
                  }}
                >
                  <Box display="flex">
                    <FormControlLabel
                      value="address1"
                      control={
                        <Radio style={{ marginTop: (-HEIGHT * 9) / 100 }} />
                      }
                      label=""
                    />
                    <Box sx={{ ml: 1 }}>
                      <Typography
                        variant="body1"
                        style={{
                          fontWeight: "700",
                          marginLeft: (-WIDTH * 2) / 100,
                        }}
                      >
                        Deliver On This Address
                      </Typography>
                      <Box
                        style={{
                          marginLeft: (-WIDTH * 2) / 100,
                          marginTop: (HEIGHT * 2) / 100,
                        }}
                      >
                        <Typography style={{ fontWeight: "700" }}>
                          Rakesh Kumar
                        </Typography>
                        <Typography variant="body2">
                          Gopabandhu Nagar, Jayapur, Infront of State Bank Of
                          India, Andheri West, Mumbai
                        </Typography>
                        <Typography variant="body2">
                          Mob: 7045510247, Alternate Mob: 1234567890
                        </Typography>
                      </Box>
                    </Box>
                    <FormControlLabel
                      style={{ marginTop: (-HEIGHT * 9) / 100 }}
                      sx={{
                        "& .MuiFormControlLabel-label": {
                          fontSize: "13px",
                        },
                      }}
                      control={<Checkbox sx={{ ml: "auto" }} />}
                      label="Set as default shipping address"
                    />
                  </Box>
                </Box>
              </RadioGroup>
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* Payment Method Selection */}
        <Paper elevation={3} sx={{ p: 3, mb: 4, mt: 3 }}>
          <Typography variant="h6">Payment Method</Typography>
          <Divider sx={{ my: 2 }} />
          <FormControl component="fieldset">
            <RadioGroup
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <FormControlLabel
                value="Credit Card"
                control={<Radio />}
                label="Credit Card"
              />
              <FormControlLabel
                value="Debit Card"
                control={<Radio />}
                label="Debit Card"
              />
              <FormControlLabel
                value="PayPal"
                control={<Radio />}
                label="PayPal"
              />
            </RadioGroup>
          </FormControl>
        </Paper>

        {/* Place Order Button */}
        <Box textAlign="center" mt={4}>
          <Button
            variant="contained"
            color="primary"
            onClick={handlePlaceOrder}
          >
            Place Order
          </Button>
        </Box>
      </Box>
      <Footer />
    </>
  );
};

export default ConfirmOrder1;
