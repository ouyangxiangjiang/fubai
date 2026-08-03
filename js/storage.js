/**
 * 临时存储模块
 * 仅存储当前会话片段，黎明时自动清零
 */

const DB_NAME = 'fubai-mirror';
const STORE_NAME = 'session';

class MirrorStorage {
    constructor() {
        this.db = null;
    }

    async open() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, 1);
            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
                }
            };
            request.onsuccess = (event) => {
                this.db = event.target.result;
                this.cleanIfDawn().then(resolve);
            };
            request.onerror = () => reject(request.error);
        });
    }

    async saveFragment(text, isUser = true) {
        if (!this.db) await this.open();
        const tx = this.db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        await store.add({ text, isUser, timestamp: Date.now() });
        return tx.complete;
    }

    async getAllFragments() {
        if (!this.db) await this.open();
        const tx = this.db.transaction(STORE_NAME, 'readonly');
        return await tx.objectStore(STORE_NAME).getAll();
    }

    async clearAll() {
        if (!this.db) await this.open();
        const tx = this.db.transaction(STORE_NAME, 'readwrite');
        await tx.objectStore(STORE_NAME).clear();
        return tx.complete;
    }

    async cleanIfDawn() {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 23) {
            await this.clearAll();
        }
    }
}

const storage = new MirrorStorage();