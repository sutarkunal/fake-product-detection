// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ProductAuth {

    struct Product {
        string productId;
        string name;
        string manufacturer;
        uint scanCount;
        bool exists;
    }

    mapping(string => Product) public products;

    // 🔹 Add new product
    function addProduct(
        string memory _productId,
        string memory _name,
        string memory _manufacturer
    ) public {

        require(!products[_productId].exists, "Product already exists");

        products[_productId] = Product(
            _productId,
            _name,
            _manufacturer,
            0,
            true
        );
    }

    // 🔹 Read product (NO state change)
    function getProduct(string memory _productId)
        public view
        returns (bool, string memory, string memory, uint)
    {
        require(products[_productId].exists, "Product does not exist");

        Product memory p = products[_productId];

        return (true, p.name, p.manufacturer, p.scanCount);
    }

    // 🔹 Update scan count (state change)
    function verifyProduct(string memory _productId) public {
        require(products[_productId].exists, "Product does not exist");

        products[_productId].scanCount++;
    }
}