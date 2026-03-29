async function main() {
  const ProductAuth = await ethers.getContractFactory("ProductAuth");
  const contract = await ProductAuth.deploy();

  await contract.waitForDeployment();

  console.log("Contract deployed to:", contract.target);
}

main();