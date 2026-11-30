class MinStack {
    constructor() {
        this.stack = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        const currentMinimum =
            this.stack.length === 0
                ? val
                : this.getMin();

        const newMinimum = Math.min(
            val,
            currentMinimum
        );

        this.stack.push([val, newMinimum]);
    }

    /**
     * @return {void}
     */
    pop() {
        this.stack.pop();
    }

    /**
     * @return {number}
     */
    top() {
        const topEntry =
            this.stack[this.stack.length - 1];

        return topEntry[0];
    }

    /**
     * @return {number}
     */
    getMin() {
        const topEntry =
            this.stack[this.stack.length - 1];

        return topEntry[1];
    }
}