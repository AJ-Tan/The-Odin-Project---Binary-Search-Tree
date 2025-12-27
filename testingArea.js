const BinaryTree = require("./BinaryTree.js");

const arrSample1 = ["F", "D", "J", "B", "E", "G", "K", "A", "C", "I", "H"];
const binaryTree = new BinaryTree(arrSample1);

console.log("----------------^Original^-------------------");

binaryTree.prettyPrint();

console.log("----------------^Test Functions^------------------");

console.log("Height of B", binaryTree.height("B"));
console.log("Depth of B", binaryTree.depth("B"));
console.log(binaryTree.isBalanced());
binaryTree.insert();

const output = [];
const cb = (data) => {
  output.push(data);
};
binaryTree.postOrderForEach(cb);
console.log("Post Order:", output);

console.log("----------------^Balanced^------------------");

binaryTree.rebalance();
binaryTree.prettyPrint();

let balancedOutput = [];
const balancedCB = (data) => {
  balancedOutput.push(data);
};

binaryTree.levelOrderForEach(balancedCB);
console.log("Level Order:", balancedOutput);
balancedOutput = [];

binaryTree.preOrderForEach(balancedCB);
console.log("Pre Order:", balancedOutput);
balancedOutput = [];

binaryTree.inOrderForEach(balancedCB);
console.log("In Order:", balancedOutput);
balancedOutput = [];

binaryTree.postOrderForEach(balancedCB);
console.log("Post Order:", balancedOutput);
balancedOutput = [];
