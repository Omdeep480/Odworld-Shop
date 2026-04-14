package com.odworldshop.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.odworldshop.dto.CartItemRequest;
import com.odworldshop.dto.RemoveCartItemRequest;
import com.odworldshop.model.Cart;
import com.odworldshop.model.User;
import com.odworldshop.service.CartService;
import com.odworldshop.service.UserService;

import jakarta.validation.Valid;

@Validated
@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;
    private final UserService userService;

    public CartController(CartService cartService, UserService userService) {
        this.cartService = cartService;
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<Cart> getCart(Authentication authentication) {
        User user = userService.getCurrentUser(authentication);
        return ResponseEntity.ok(cartService.getCartForUser(user.getId()));
    }

    @PostMapping("/add")
    public ResponseEntity<Cart> addToCart(@Valid @RequestBody CartItemRequest request, Authentication authentication) {
        User user = userService.getCurrentUser(authentication);
        return ResponseEntity.ok(cartService.addToCart(user.getId(), request));
    }

    @DeleteMapping("/remove")
    public ResponseEntity<Cart> removeFromCart(@Valid @RequestBody RemoveCartItemRequest request, Authentication authentication) {
        User user = userService.getCurrentUser(authentication);
        return ResponseEntity.ok(cartService.removeFromCart(user.getId(), request.getProductId()));
    }
}
