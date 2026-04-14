package com.odworldshop.service;

import java.time.Instant;
import java.util.List;

import org.springframework.stereotype.Service;

import com.odworldshop.dto.ProductRequest;
import com.odworldshop.model.Product;
import com.odworldshop.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getProducts(String search, String category) {
        boolean hasSearch = search != null && !search.isBlank();
        boolean hasCategory = category != null && !category.isBlank();

        if (hasSearch) {
            List<Product> searched = productRepository.findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(search, search);
            if (hasCategory) {
                return searched.stream()
                        .filter(product -> product.getCategory() != null && product.getCategory().equalsIgnoreCase(category))
                        .toList();
            }
            return searched;
        }

        if (hasCategory) {
            return productRepository.findByCategoryIgnoreCase(category);
        }

        return productRepository.findAll();
    }

    public Product getProductById(String id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Product not found"));
    }

    public Product createProduct(ProductRequest request) {
        Product product = mapToProduct(request, new Product());
        return productRepository.save(product);
    }

    public Product updateProduct(String id, ProductRequest request) {
        Product existing = getProductById(id);
        Product updated = mapToProduct(request, existing);
        updated.setId(id);
        updated.setCreatedAt(existing.getCreatedAt());
        updated.setUpdatedAt(Instant.now());
        return productRepository.save(updated);
    }

    public void deleteProduct(String id) {
        productRepository.deleteById(id);
    }

    private Product mapToProduct(ProductRequest request, Product product) {
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setCategory(request.getCategory());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setImageUrl(request.getImageUrl());
        product.setTags(request.getTags());
        product.setFeatured(request.isFeatured());
        if (product.getCreatedAt() == null) {
            product.setCreatedAt(Instant.now());
        }
        product.setUpdatedAt(Instant.now());
        return product;
    }
}
