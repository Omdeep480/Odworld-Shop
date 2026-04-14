package com.odworldshop.dto;

import jakarta.validation.constraints.NotBlank;

public class RemoveCartItemRequest {
    @NotBlank
    private String productId;

    public RemoveCartItemRequest() {
    }

    public String getProductId() {
        return productId;
    }

    public void setProductId(String productId) {
        this.productId = productId;
    }
}
