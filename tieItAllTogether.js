const BinaryTree = require("./BinaryTree.js");

const tree = new BinaryTree();

console.log("----------------Original-------------------");

tree.prettyPrint();
console.log(`Is tree balanced? ${tree.isBalanced()}`);

// Print Level Order, Preorder, Inorder, Postorder===================
let orderOutput = [];
const orderCB = (data) => {
  orderOutput.push(data);
};

tree.levelOrderForEach(orderCB);
console.log("Levelorder:", orderOutput);
orderOutput = [];

tree.preOrderForEach(orderCB);
console.log("Preorder:", orderOutput);
orderOutput = [];

tree.inOrderForEach(orderCB);
console.log("Inorder:", orderOutput);
orderOutput = [];

tree.postOrderForEach(orderCB);
console.log("Postorder:", orderOutput);
orderOutput = [];

// Insert 100 values===================================

for (let i = 0; i < 100; i++) {
  tree.insert(Math.floor(Math.random() * 100) + 101);
}

// ====================================================

console.log("----------------Added 100 more entries-------------------");

tree.prettyPrint();
console.log(`Is tree balanced? ${tree.isBalanced()}`);

tree.rebalance();

console.log("--------------------After Rebalance-------------------");
tree.prettyPrint();
console.log(`Is tree balanced? ${tree.isBalanced()}`);

tree.levelOrderForEach(orderCB);
console.log("Levelorder:", orderOutput);
orderOutput = [];

tree.preOrderForEach(orderCB);
console.log("Preorder:", orderOutput);
orderOutput = [];

tree.inOrderForEach(orderCB);
console.log("Inorder:", orderOutput);
orderOutput = [];

tree.postOrderForEach(orderCB);
console.log("Postorder:", orderOutput);
orderOutput = [];
