require("dotenv").config({ path: "./.env" });

const express = require("express");
const { ethers } = require("ethers");
const cors = require("cors");
const multer = require("multer");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// 🟢 TEMP DB (for images + listing)
const productsDB = [];

// 🟢 MULTER SETUP
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage });

// 🟢 CONTRACT SETUP
const contractAddress = "0xF2ef02f595E4b26f1fDE97b8c0cbfdfec878D328";

const abi = [
  {
    "inputs": [
      { "internalType": "string", "name": "_productId", "type": "string" },
      { "internalType": "string", "name": "_name", "type": "string" },
      { "internalType": "string", "name": "_manufacturer", "type": "string" }
    ],
    "name": "addProduct",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_productId", "type": "string" }
    ],
    "name": "getProduct",
    "outputs": [
      { "internalType": "bool", "name": "", "type": "bool" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "uint256", "name": "", "type": "uint256" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_productId", "type": "string" }
    ],
    "name": "verifyProduct",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
const contract = new ethers.Contract(contractAddress, abi, wallet);

// 🟢 ADD PRODUCT
app.post("/add-product", upload.single("image"), async (req, res) => {
  const { id, name, manufacturer } = req.body;
  const image = req.file ? req.file.filename : null;

  if (!id || !name || !manufacturer) {
    return res.status(400).send("Missing fields");
  }

  try {
    const tx = await contract.addProduct(id, name, manufacturer);
    await tx.wait();

    productsDB.push({ id, name, manufacturer, image });

    res.json({ message: "Product added", image });

  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

// 🟢 GET ALL PRODUCTS (for customer page)
app.get("/products", (req, res) => {
  res.json(productsDB);
});

// 🟢 VERIFY PRODUCT
app.get("/verify/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const data = await contract.getProduct(id);

    const tx = await contract.verifyProduct(id);
    await tx.wait();

    res.json({
      success: data[0],
      name: data[1],
      manufacturer: data[2],
      scanCount: data[3].toString(),
    });

  } catch (err) {
    console.error("VERIFY ERROR:", err.message);
    res.status(404).send("Fake product");
  }
});

app.listen(5000, () => console.log("Server running"));