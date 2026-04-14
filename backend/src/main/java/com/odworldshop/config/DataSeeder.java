package com.odworldshop.config;

import java.math.BigDecimal;
import java.util.List;
import java.util.Set;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.odworldshop.model.Product;
import com.odworldshop.model.Role;
import com.odworldshop.model.User;
import com.odworldshop.repository.ProductRepository;
import com.odworldshop.repository.UserRepository;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(ProductRepository productRepository, UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedAdmin();
        seedProducts();
    }

    private void seedAdmin() {
        if (!userRepository.existsByEmail("admin@odworldshop.com")) {
            User admin = new User();
            admin.setFullName("ODWORLD Admin");
            admin.setEmail("admin@odworldshop.com");
            admin.setPassword(passwordEncoder.encode("Admin@123"));
            admin.setRoles(Set.of(Role.ROLE_ADMIN, Role.ROLE_USER));
            userRepository.save(admin);
        }
    }

    private void seedProducts() {
        if (productRepository.count() > 0) {
            return;
        }

        productRepository.saveAll(List.of(
                createProduct("Nebula Noise-Canceling Headphones",
                        "Immersive over-ear headphones with adaptive ANC and 40-hour battery life.",
                        "Audio", "199.99", 35,
                        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
                        List.of("wireless", "premium", "travel"), true),
                createProduct("Orbit Smartwatch X",
                        "A sleek smartwatch with fitness insights, GPS tracking, and AMOLED display.",
                        "Wearables", "249.00", 28,
                        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
                        List.of("fitness", "smartwatch"), true),
                createProduct("Flux Mechanical Keyboard",
                        "Low-profile mechanical keyboard tuned for creators, coders, and gamers.",
                        "Accessories", "129.50", 42,
                        "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=900&q=80",
                        List.of("keyboard", "mechanical"), false),
                createProduct("Atlas Urban Backpack",
                        "Weather-ready backpack with laptop sleeve, modular pockets, and clean aesthetics.",
                        "Lifestyle", "89.99", 56,
                        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
                        List.of("travel", "daily carry"), false)));
    }

    private Product createProduct(String name,
                                  String description,
                                  String category,
                                  String price,
                                  int stock,
                                  String imageUrl,
                                  List<String> tags,
                                  boolean featured) {
        Product product = new Product();
        product.setName(name);
        product.setDescription(description);
        product.setCategory(category);
        product.setPrice(new BigDecimal(price));
        product.setStock(stock);
        product.setImageUrl(imageUrl);
        product.setTags(tags);
        product.setFeatured(featured);
        return product;
    }
}
