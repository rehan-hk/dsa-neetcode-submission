class Singleton {
    /**
     * In JavaScript consider this method as the 'getInstance'
     * 
     * when I am doing new Singleton() this should set the class object somewhere and if it is already set then it should not be doing anything except returning the same 
     * so we need some kind of global variable to store it without calling the constructor in the constructor
     */

    
    
    
    
    static #instance = null;
    constructor() {
        if (Singleton.#instance) { 
            return Singleton.#instance
        }
        Singleton.#instance = this;
        this.value= null; 
        
    }

    

    /**
     * @return {string}
     */
    getValue() {
        return this.value    
    }

    /**
     * @param {string} value
     * @return {void}
     */
    setValue(value) {
        this.value = value;
    }

}
