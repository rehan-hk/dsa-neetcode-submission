class MyHashSet {
    #bucketSize = 10009 
    constructor() {
        this.buckets =  Array.from({ length: this.#bucketSize }, () => []);
    }

    #getHash(key) { 
        return key%this.#bucketSize;
    }
    /**
     * @param {number} key
     * @return {void}
     */
    add(key) {
        if (!this.contains(key)) { 
            const index = this.#getHash(key);
            this.buckets[index].push(key); 
        }
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key) {
        if (this.contains(key)) { 
            const index = this.#getHash(key);
            for (let i = 0; i < this.buckets[index].length; i++) {
                if( this.buckets[index][i] === key) { 
                    this.buckets[index][i] = this.buckets[this.buckets.length-1]; 
                    this.buckets[index].pop();
                }
            }
        }
    }

    /**
     * @param {number} key
     * @return {boolean}
     */
    contains(key) {
        const index = this.#getHash(key); 
        let has = false;
        for (let i = 0; i < this.buckets[index].length; i ++) { 
            if (this.buckets[index][i] === key) { 
                has = true;
                break;
            }
        }
        return has; 
    }
}
