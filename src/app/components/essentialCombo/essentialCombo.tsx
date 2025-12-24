import React, { useEffect, useState } from "react";
import {
    Container,
    Grid,
    Card,
    CardContent,
    Typography,
    Button,
    Checkbox,
    FormControlLabel,
    TextField,
    Box,
    Divider,
    Select,
    MenuItem,
    Avatar,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    SelectChangeEvent,
} from "@mui/material";

const HEIGHT = window.innerHeight;
const WIDTH = window.innerWidth;

class ProductRelations {
    "productRelationId": number;
    "productId": number;
    "relatedProductId": number;
    "slimProduct": {
        "productId": number;
        "productName": string;
        "productImageUrl": string;
        "mrpPrice": number;
        "taxPercent": number
    }
}

const EssentialCombo: React.FC<any> = ({ productObj, addCombo, removeCombo }) => {
    const handleCheckbox = async (e: any, item: any, index: number) => {
        if (e == 'on') {
            let cartItem = {
                product: {
                    productId: item.slimProduct.productId,
                    productName: item.slimProduct.productName,
                    salePrice: item.slimProduct.salePrice,
                },
                quantity: 1,
                unitPrice: item.slimProduct.mrpPrice,
                totalPrice: (item.slimProduct.mrpPrice + (item.slimProduct.mrpPrice * item.slimProduct.taxPercent) / 100),
            };
            addCombo(cartItem);
        } else {
            removeCombo(index);
        }
    };
    return <>
        <Typography variant="h6">Essential Combo</Typography>
        {productObj &&
            productObj.productRelations &&
            productObj.productRelations.length !== 0 ? (
            productObj.productRelations.map(
                (
                    item: ProductRelations,
                    index: number
                ) => (
                    <List>
                        <ListItem style={{ marginLeft: (-WIDTH * 1.5) / 100 }}>
                            <Checkbox onClick={(e: any) => handleCheckbox(e.target.value, item, index)} />
                            <ListItemAvatar>
                                <Avatar src={item.slimProduct.productImageUrl} />{" "}
                            </ListItemAvatar>
                            <ListItemText
                                primary={item.slimProduct.productName}
                                secondary={item.slimProduct.mrpPrice ? "$" + item.slimProduct.mrpPrice : "$0.00"}
                            />
                        </ListItem>
                    </List>
                )
            )
        ) : ""}
    </>
};


export default EssentialCombo;
