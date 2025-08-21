import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
    Container,
    Grid,
    Typography,
    Button,
    Box,
    CircularProgress,
    Paper,
    ImageList,
    ImageListItem
} from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import axios from 'axios';
import { Product } from '../types';

interface ProductDetailsProps {
    onAddToCart: (product: Product) => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ onAddToCart }) => {
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    
    // Simulated multiple images - in a real app, these would come from your API
    const generateMultipleImages = (mainImage: string) => [
        mainImage,
        mainImage.replace('.jpg', '-2.jpg'),
        mainImage.replace('.jpg', '-3.jpg'),
        mainImage.replace('.jpg', '-4.jpg')
    ];

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
                setProduct(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching product:', error);
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
                <CircularProgress />
            </Container>
        );
    }

    if (!product) {
        return (
            <Container>
                <Typography variant="h5">Product not found</Typography>
            </Container>
        );
    }

    const images = generateMultipleImages(product.image);

    return (
        <Container sx={{ py: 4 }}>
            <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                    <Paper elevation={3} sx={{ p: 2 }}>
                        <img
                            src={product.image}
                            alt={product.title}
                            style={{
                                width: '100%',
                                height: 'auto',
                                maxHeight: '400px',
                                objectFit: 'contain'
                            }}
                        />
                        <ImageList sx={{ mt: 2 }} cols={4} rowHeight={100}>
                            {images.map((img, index) => (
                                <ImageListItem key={index}>
                                    <img
                                        src={img}
                                        alt={`${product.title} view ${index + 1}`}
                                        style={{ objectFit: 'contain' }}
                                        loading="lazy"
                                    />
                                </ImageListItem>
                            ))}
                        </ImageList>
                    </Paper>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Typography variant="h4" gutterBottom>
                        {product.title}
                    </Typography>
                    <Typography variant="h5" color="primary" gutterBottom>
                        ₹{product.price}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" paragraph>
                        {product.description}
                    </Typography>
                    <Typography variant="subtitle1" gutterBottom>
                        Category: {product.category}
                    </Typography>
                    <Box sx={{ mt: 4 }}>
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            startIcon={<ShoppingCart />}
                            onClick={() => onAddToCart(product)}
                        >
                            Add to Cart
                        </Button>
                    </Box>
                </Grid>
            </Grid>
        </Container>
    );
};

export default ProductDetails; 