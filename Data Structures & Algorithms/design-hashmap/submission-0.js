class MyHashMap {
    #mapSize = 10009
    constructor() {
        this.internalMap = Array.from( { length: this.#mapSize }, () => [])
    }


    #getHash (key){ 
        return key%this.#mapSize;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        const hashKey = this.#getHash(key); 
        this.internalMap[hashKey] = [key, value];
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        const index = this.#getHash(key)
        if (this.internalMap[index].length > 0) { 
            return this.internalMap[index][1];
        };
        return -1; 
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key) {
        const index = this.#getHash(key); 
        if (this.internalMap[index]) { 
            this.internalMap[index] = [];
        }
    }
}