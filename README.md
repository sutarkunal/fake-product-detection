# Sample Hardhat Project

This project demonstrates a basic Hardhat use case. It comes with a sample contract, a test for that contract, and a script that deploys that contract.

Try running some of the following tasks:

```shell
npx hardhat help
npx hardhat test
REPORT_GAS=true npx hardhat test
npx hardhat node
npx hardhat run scripts/deploy.js
```
# 🛡️ Blockchain-Based Fake Product Detection System

A full-stack application that uses blockchain technology to verify the authenticity of products and prevent counterfeit goods.

---

## 🚀 Overview

This system allows manufacturers to register products on the blockchain and customers to verify them using a QR code or product ID.

- Each product is stored securely on the Ethereum blockchain
- Customers can verify if a product is genuine or fake
- QR codes provide quick and easy verification

---

## 🎯 Features

✔ Add product (Manufacturer panel)  
✔ Upload product image  
✔ Generate QR code for each product  
✔ Customer product listing (shopping-style UI)  
✔ Search product by ID  
✔ Verify product authenticity using blockchain  
✔ Detect fake or non-existent products  
✔ Track number of times a product is scanned  

---

## 🧠 How It Works

1. Manufacturer adds product details (ID, name, manufacturer)
2. Product is stored on the blockchain via a smart contract
3. A QR code is generated for the product
4. Customer scans QR or searches product ID
5. Backend verifies product using blockchain
6. Result is shown as:
   - ✅ Genuine Product
   - ❌ Fake Product

---

## 🧱 Tech Stack

### Frontend
- React.js
- Axios
- React Router
- QR Code Generator

### Backend
- Node.js
- Express.js
- Multer (for image upload)
- Ethers.js

### Blockchain
- Solidity (Smart Contract)
- Ethereum (Sepolia Testnet)
- MetaMask

---

## 📂 Project Structure
