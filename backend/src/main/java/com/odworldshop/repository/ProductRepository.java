package com.odworldshop.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.odworldshop.model.Product;

public interface ProductRepository extends MongoRepository<Product, String> {
    List<Product> findByCategoryIgnoreCase(String category);
    List<Product> findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(String name, String description);
}
