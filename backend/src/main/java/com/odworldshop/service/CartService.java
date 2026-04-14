package com.odworldshop.service;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.odworldshop.dto.CartItemRequest;
import com.odworldshop.model.Cart;
import com.odworldshop.model.CartItem;
import com.odworldshop.model.Product;
import com.odworldshop.repository.CartRepository;

@Service
public class CartService {

    private final CartRepository cartRepository;
    private final ProductService productService;

    public CartService(CartRepository cartRepository, ProductService productService) {
        this.cartRepository = cartRepository;
        this.productService = productService;
    }

    public Cart getCartForUser(String userId) {
        return cartRepository.findByUserId(userId)
                .orElseGet(() -> {
                    Cart cart = new Cart();
                    cart.setUserId(userId);
                    return cartRepository.save(cart);
                });
    }

    public Cart addToCart(String userId, CartItemRequest request) {
        Cart cart = getCartForUser(userId);
        Product product = productService.getProductById(request.getProductId());

        List<CartItem> items = new ArrayList<>(cart.getItems());
        CartItem existing = items.stream()
                .filter(item -> item.getProductId().equals(product.getId()))
                .findFirst()
                .orElse(null);

        if (existing != null) {
            existing.setQuantity(request.getQuantity());
        } else {
            CartItem cartItem = new CartItem();
            cartItem.setProductId(product.getId());
            cartItem.setProductName(product.getName());
            cartItem.setImageUrl(product.getImageUrl());
            cartItem.setPrice(product.getPrice());
            cartItem.setQuantity(request.getQuantity());
            items.add(cartItem);
        }

        cart.setItems(items);
        return saveCart(cart);
    }

    public Cart removeFromCart(String userId, String productId) {
        Cart cart = getCartForUser(userId);
        cart.setItems(cart.getItems().stream()
                .filter(item -> !item.getProductId().equals(productId))
                .toList());
        return saveCart(cart);
    }

    public void clearCart(String userId) {
        Cart cart = getCartForUser(userId);
        cart.setItems(List.of());
        saveCart(cart);
    }

    private Cart saveCart(Cart cart) {
        BigDecimal total = cart.getItems().stream()
                .map(item -> item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        cart.setTotalAmount(total);
        cart.setUpdatedAt(Instant.now());
        return cartRepository.save(cart);
    }
}
