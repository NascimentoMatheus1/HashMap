class hashMap {
    constructor() {
        this.loadFactor = 0.75;
        this.capacity = 16;
        this.buckets = [];
        this.length = 0;
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }
        return hashCode % this.capacity;
    }

    growBuckets() {
        if (this.loadFactor * this.capacity < this.length) {
            this.capacity = this.capacity * 2;
        }
    }

    set(key, value) {
        const hash = this.hash(key);
        this.buckets[hash] = [key, value];
        this.length++;
        this.growBuckets();
    }

    get(key) {
        const hash = this.hash(key);
        if (!this.buckets[hash]) return null;
        if (this.buckets[hash][0] !== key) return null;
        return this.buckets[hash][1];
    }

    has(key) {
        const hash = this.hash(key);
        if (!this.buckets[hash]) return false;
        if (this.buckets[hash][0] !== key) return false;
        return true;
    }

    remove(key) {
        const hash = this.hash(key);
        if (!this.buckets[hash]) return false;
        if (this.buckets[hash][0] !== key) return false;
        this.buckets[hash] = undefined;
        this.length--;
        return true;
    }

    length() {
        return this.length;
    }

    clear() {
        this.buckets = [];
    }

    keys() {
        const keys = [];
        for (let i = 0; i < this.buckets.length; i++) {
            if (this.buckets[i]) keys.push(this.buckets[i][0]);
        }
        return keys;
    }

    values() {
        const values = [];
        for (let i = 0; i < this.buckets.length; i++) {
            if (this.buckets[i]) values.push(this.buckets[i][1]);
        }
        return values;
    }

    entries(){
        const entries = [];
        for (let i = 0; i < this.buckets.length; i++) {
            if (this.buckets[i]) entries.push(this.buckets[i]);
        }
        return entries;
    }
}


