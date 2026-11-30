class Solution {
    buildTree(preorder, inorder) {
        let index = 0; 
        let map = new Map()

        inorder.forEach((val, index) => map.set(val,index))

        const build = (left, right) => { 
            if ( left > right ) return null; 

            const rootVal = preorder[index]; 
            index++;
            const root = new TreeNode(rootVal);

            const indexInInorder = map.get(rootVal);


            root.left = build(left, indexInInorder-1); 
            root.right = build(indexInInorder+1, right); 


            return root;

        }


        return build(0, preorder.length-1);
    }
}