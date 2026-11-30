class MyHashMap {
    #mapSize = 10009;

    constructor() {
        this.internalMap = Array.from(
            { length: this.#mapSize },
            () => []
        );
    }

    #getHash(key) {
        return key % this.#mapSize;
    }

    put(key, value) {
        const index = this.#getHash(key);
        const bucket = this.internalMap[index];

        // Update an existing key.
        for (const pair of bucket) {
            if (pair[0] === key) {
                pair[1] = value;
                return;
            }
        }

        // Otherwise insert a new pair.
        bucket.push([key, value]);
    }

    get(key) {
        const index = this.#getHash(key);
        const bucket = this.internalMap[index];

        for (const pair of bucket) {
            if (pair[0] === key) {
                return pair[1];
            }
        }

        return -1;
    }

    remove(key) {
        const index = this.#getHash(key);
        const bucket = this.internalMap[index];

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket[i] = bucket[bucket.length - 1];
                bucket.pop();
                return;
            }
        }
    }
}