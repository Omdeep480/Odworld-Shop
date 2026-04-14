package com.odworldshop.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.odworldshop.dto.OrderRequest;
import com.odworldshop.model.Order;
import com.odworldshop.model.Role;
import com.odworldshop.model.User;
import com.odworldshop.service.OrderService;
import com.odworldshop.service.UserService;

import jakarta.validation.Valid;

@Validated
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;
    private final UserService userService;

    public OrderController(OrderService orderService, UserService userService) {
        this.orderService = orderService;
        this.userService = userService;
    }

    @PostMapping
    public ResponseEntity<Order> createOrder(@Valid @RequestBody OrderRequest request, Authentication authentication) {
        User user = userService.getCurrentUser(authentication);
        return ResponseEntity.ok(orderService.createOrder(user, request));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Order>> getUserOrders(@PathVariable String userId, Authentication authentication) {
        User user = userService.getCurrentUser(authentication);
        boolean isAdmin = user.getRoles().contains(Role.ROLE_ADMIN);
        if (!user.getId().equals(userId) && !isAdmin) {
            throw new IllegalArgumentException("Access denied");
        }
        return ResponseEntity.ok(orderService.getOrdersForUser(userId));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }
}
