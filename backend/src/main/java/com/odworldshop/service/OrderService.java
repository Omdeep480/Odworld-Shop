package com.odworldshop.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.odworldshop.dto.OrderRequest;
import com.odworldshop.model.Cart;
import com.odworldshop.model.Order;
import com.odworldshop.model.OrderItem;
import com.odworldshop.model.User;
import com.odworldshop.repository.OrderRepository;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final CartService cartService;

    public OrderService(OrderRepository orderRepository, CartService cartService) {
        this.orderRepository = orderRepository;
        this.cartService = cartService;
    }

    public Order createOrder(User user, OrderRequest request) {
        Cart cart = cartService.getCartForUser(user.getId());
        if (cart.getItems().isEmpty()) {
            throw new IllegalArgumentException("Cart is empty");
        }

        List<OrderItem> orderItems = cart.getItems().stream()
                .map(item -> {
                    OrderItem orderItem = new OrderItem();
                    orderItem.setProductId(item.getProductId());
                    orderItem.setProductName(item.getProductName());
                    orderItem.setImageUrl(item.getImageUrl());
                    orderItem.setPrice(item.getPrice());
                    orderItem.setQuantity(item.getQuantity());
                    return orderItem;
                })
                .toList();

        Order order = new Order();
        order.setUserId(user.getId());
        order.setCustomerName(request.getCustomerName());
        order.setCustomerEmail(request.getCustomerEmail());
        order.setShippingAddress(request.getShippingAddress());
        order.setCity(request.getCity());
        order.setPostalCode(request.getPostalCode());
        order.setCountry(request.getCountry());
        order.setItems(orderItems);
        order.setTotalAmount(cart.getTotalAmount());

        Order saved = orderRepository.save(order);
        cartService.clearCart(user.getId());
        return saved;
    }

    public List<Order> getOrdersForUser(String userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc();
    }
}
