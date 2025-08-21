import React from 'react';
import {
    Container,
    Typography,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Avatar,
    IconButton,
    Button,
    Box,
    Divider
} from '@mui/material';
import { Add, Remove, Delete } from '@mui/icons-material';
import { CartItem } from '../types';

interface CartProps {
    items: CartItem[];
    onUpdateQuantity: (id: number, change: number) => void;
    onRemoveItem: (id: number) => void;
}

const Cart: React.FC<CartProps> = ({ items, onUpdateQuantity, onRemoveItem }) => {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (items.length === 0) {
        return (
            <Container sx={{ py: 4, textAlign: 'center' }}>
                <Typography variant="h5">Your cart is empty</Typography>
            </Container>
        );
    }

    return (
        <Container sx={{ py: 4 }}>
            <Typography variant="h4" gutterBottom>
                Shopping Cart
            </Typography>
            <List>
                {items.map((item) => (
                    <React.Fragment key={item.id}>
                        <ListItem
                            secondaryAction={
                                <IconButton edge="end" onClick={() => onRemoveItem(item.id)}>
                                    <Delete />
                                </IconButton>
                            }
                        >
                            <ListItemAvatar>
                                <Avatar alt={item.title} src={item.image} variant="square" sx={{ width: 60, height: 60 }} />
                            </ListItemAvatar>
                            <ListItemText
                                primary={item.title}
                                secondary={
                                    <Box sx={{ mt: 1 }}>
                                        <Typography variant="body2">₹{item.price}</Typography>
                                        <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                                            <IconButton size="small" onClick={() => onUpdateQuantity(item.id, -1)}>
                                                <Remove />
                                            </IconButton>
                                            <Typography sx={{ mx: 2 }}>{item.quantity}</Typography>
                                            <IconButton size="small" onClick={() => onUpdateQuantity(item.id, 1)}>
                                                <Add />
                                            </IconButton>
                                        </Box>
                                    </Box>
                                }
                            />
                        </ListItem>
                        <Divider />
                    </React.Fragment>
                ))}
            </List>
            <Box sx={{ mt: 4, textAlign: 'right' }}>
                <Typography variant="h5" gutterBottom>
                    Total: ₹{total.toFixed(2)}
                </Typography>
                <Button variant="contained" color="primary" size="large">
                    Checkout
                </Button>
            </Box>
        </Container>
    );
};

export default Cart; 