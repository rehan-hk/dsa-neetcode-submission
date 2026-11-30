class MinStack {
    private minIndex = -1; 
    private stack = [];
    constructor() {

    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        if (this.stack.length === 0) { 
            this.stack.push(val); 
            this.minIndex = 0;
            return 
        }
        if (val < this.stack[this.minIndex]) { 
            this.stack.push(val); 
            this.minIndex= this.stack.length - 1;
        } else { 
            this.stack.push(val);
        }
    }

    /**
     * @return {void}
     */
    pop(): void {
        const elemToBePopped = this.stack.at(-1);
        if (elemToBePopped === this.stack[this.minIndex]) { 
            this.stack.pop();
            let minIndex = 0;
            for( let i = 1; i < this.stack.length; i++) { 
                if( this.stack[i] < this.stack[minIndex] ) { 
                    minIndex = i;
                }
            }
            this.minIndex = minIndex;
        }else { 
        this.stack.pop(); 
        }
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.stack.at(-1);
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.stack[this.minIndex];
    }
}
