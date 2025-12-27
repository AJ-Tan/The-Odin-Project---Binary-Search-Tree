class BinaryTree {
  constructor(
    arr = Array.from({ length: 100 }, () => Math.floor(Math.random() * 100) + 1)
  ) {
    this.size = arr.length;
    this.root = this.buildTree([...new Set(arr)]);
  }

  buildTree(array, tree = { root: null }) {
    if (!array) return;
    // Returns tree after recursing through the array
    if (array.length < 1) return tree.root;
    const currentNode = new Node(array.shift());
    const currentValue = currentNode.data;

    if (!tree.root) tree.root = currentNode;
    else {
      let cycleNode = tree.root;
      let whichNode = cycleNode.data > currentValue ? "left" : "right";

      while (cycleNode[whichNode]) {
        cycleNode = cycleNode[whichNode];
        whichNode = cycleNode.data > currentValue ? "left" : "right";
      }
      cycleNode[whichNode] = currentNode;
    }

    return this.buildTree(array, tree);
  }

  insert(value, cycleNode = this.root) {
    if (!value) return;
    const insertNode = new Node(value);
    this.size++;
    if (!this.root) this.root = insertNode;

    let whichNode = cycleNode.data > value ? "left" : "right";
    try {
      while (cycleNode[whichNode]) {
        if (cycleNode[whichNode].data === value) return;

        cycleNode = cycleNode[whichNode];
        whichNode = cycleNode.data > value ? "left" : "right";
      }
      cycleNode[whichNode] = insertNode;
    } catch (err) {
      console.log(err.message);
    }
  }

  delete(value) {
    if (!this.root) return false;

    const { findNode, previousFindNode, whichFindNode } = this.find(value, 1);
    if (!findNode) return false;
    if (this.size <= 1) {
      this.size--;
      this.root = null;
      return true;
    }

    this.size--;
    if (!findNode.right && !findNode.left) {
      previousFindNode[whichFindNode] = null;
      return true;
    }

    let leafNodeObj = null;
    if (findNode.right) {
      leafNodeObj = this.getLeafNode(findNode.right, findNode);
    } else {
      leafNodeObj = this.getLeafNode(findNode.left, findNode, "right");
    }
    const { leafNode, previousLeafNode, leafDirection } = leafNodeObj;
    const invertLeafDirection = leafDirection === "left" ? "right" : "left";

    let temp;
    if (!previousFindNode) {
      temp = this.root;
      this.root = leafNode;
    } else {
      temp = findNode;
      previousFindNode[whichFindNode] = leafNode;
    }

    leafNode[leafDirection] = temp[leafDirection];
    previousLeafNode[leafDirection] = leafNode[invertLeafDirection];

    if (leafNode !== temp[invertLeafDirection])
      leafNode[invertLeafDirection] = temp[invertLeafDirection];
  }

  getLeafNode(node, currentNode, leafDirection = "left") {
    let leafNode = node;
    let previousLeafNode = currentNode;
    while (leafNode[leafDirection]) {
      previousLeafNode = leafNode;
      leafNode = leafNode[leafDirection];
    }
    return { leafNode, previousLeafNode, leafDirection };
  }

  find(value, mode = 0) {
    if (!this.root) return this.root;
    let cycleNode = this.root;
    let whichFindNode;
    let findNode = null;
    let previousFindNode = null;
    let depth = 0;

    while (cycleNode && !findNode) {
      if (cycleNode.data === value) findNode = cycleNode;
      else {
        whichFindNode = cycleNode.data > value ? "left" : "right";
        previousFindNode = cycleNode;
        cycleNode = cycleNode[whichFindNode];
        depth++;
      }
    }

    return !mode
      ? findNode
      : {
          findNode,
          previousFindNode,
          whichFindNode,
          depth: findNode ? depth : null,
        };
  }

  prettyPrint(node = this.root, prefix = "", isLeft = true) {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      this.prettyPrint(
        node.right,
        `${prefix}${isLeft ? "│   " : "    "}`,
        false
      );
    }
    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
    if (node.left !== null) {
      this.prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
    }
  }

  height(value) {
    const getNode = this.find(value);
    if (!getNode) return null;
    const getHeight = (node, queue = [], height = 0) => {
      if (queue.length === 0 && !node) return height;

      if (node.left !== null)
        queue.push({ queueNode: node.left, queueHeight: height + 1 });
      if (node.right !== null)
        queue.push({ queueNode: node.right, queueHeight: height + 1 });

      const q = queue.shift();
      return getHeight(q?.queueNode || null, queue, q?.queueHeight || height);
    };
    return getHeight(getNode);
  }

  depth(value) {
    const { depth } = this.find(value, 1);
    return depth;
  }

  levelOrderForEach(cb) {
    try {
      if (typeof cb !== "function") throw new Error("Not a callback");

      const levelOrder = (queue = [this.root]) => {
        const currentNode = queue.shift();
        if (queue.length === 0 && !currentNode) return;

        cb(currentNode.data);

        if (currentNode.left) queue.push(currentNode.left);
        if (currentNode.right) queue.push(currentNode.right);

        levelOrder(queue);
      };

      levelOrder();
    } catch (err) {
      console.log(err.message);
    }
  }

  preOrderForEach(cb) {
    try {
      if (typeof cb !== "function") throw new Error("Not a callback");

      const preOrder = (queue = [this.root]) => {
        const currentNode = queue.shift();
        if (queue.length === 0 && !currentNode) return;

        cb(currentNode.data);

        if (currentNode.right) queue.unshift(currentNode.right);
        if (currentNode.left) queue.unshift(currentNode.left);
        preOrder(queue);
      };

      preOrder();
    } catch (err) {
      console.log(err.message);
    }
  }

  inOrderForEach(cb) {
    try {
      if (typeof cb !== "function") throw new Error("Not a callback");

      const inOrder = (node = this.root) => {
        if (node.left) inOrder(node.left);
        cb(node.data);
        if (node.right) inOrder(node.right);
      };

      inOrder();
    } catch (err) {
      console.log(err.message);
    }
  }

  postOrderForEach(cb) {
    try {
      if (typeof cb !== "function") throw new Error("Not a callback");

      const postOrder = (node = this.root) => {
        if (node.left) postOrder(node.left);
        if (node.right) postOrder(node.right);
        cb(node.data);
      };

      postOrder();
    } catch (err) {
      console.log(err.message);
    }
  }

  isBalanced() {
    const checkBalance = (node, depth = 0) => {
      if (!node) return depth;

      let leftNode = depth;
      if (node.left) leftNode = checkBalance(node.left, depth + 1);

      let rightNode = depth;
      if (node.right) rightNode = checkBalance(node.right, depth + 1);

      if (!leftNode || !rightNode) return false;

      const difference = Math.abs(leftNode - rightNode);
      if (difference > 1) {
        return false;
      }

      return leftNode > rightNode ? leftNode : rightNode;
    };

    return checkBalance(this.root) !== false;
  }

  _balanceArray(arr) {
    const fnBalance = (arr, output = []) => {
      if (arr.length < 3) {
        output.push(...arr);
        return;
      }
      const middleLength = Math.ceil(arr.length / 2) - 1;
      output.push(arr[middleLength]);

      fnBalance(arr.slice(0, middleLength), output);
      fnBalance(arr.slice(middleLength + 1), output);
      return output;
    };

    return fnBalance(arr);
  }

  rebalance() {
    if (!this.root) return;

    let newArr = [];
    const cbFunction = (data) => {
      newArr.push(data);
    };
    this.inOrderForEach(cbFunction);

    newArr = this._balanceArray(newArr);
    this.root = this.buildTree(newArr);
  }
}

class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

module.exports = BinaryTree;
