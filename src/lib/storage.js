/**
 * Utility for interacting with Browser LocalStorage
 */
export const storage = {
    /**
     * Set a value in localStorage with automatic JSON serialization
     * @param {string} key 
     * @param {any} value 
     */
    set: (key, value) => {
        try {
            const serializedValue = JSON.stringify(value);
            localStorage.setItem(key, serializedValue);
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    },

    /**
     * Get a value from localStorage with automatic JSON parsing
     * @param {string} key 
     * @returns {any}
     */
    get: (key) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return null;
        }
    },

    /**
     * Remove an item from localStorage
     * @param {string} key 
     */
    remove: (key) => {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error('Error removing from localStorage:', error);
        }
    },

    /**
     * Clear all items from localStorage
     */
    clear: () => {
        try {
            localStorage.clear();
        } catch (error) {
            console.error('Error clearing localStorage:', error);
        }
    }
};

/**
 * Utility for interacting with Browser Cookies
 */
export const cookies = {
    /**
     * Set a cookie
     * @param {string} name 
     * @param {string} value 
     * @param {number} days - Number of days until expiration
     */
    set: (name, value, days = 7) => {
        try {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            const expires = "; expires=" + date.toUTCString();
            document.cookie = name + "=" + (value || "") + expires + "; path=/; SameSite=Lax";
        } catch (error) {
            console.error('Error setting cookie:', error);
        }
    },

    /**
     * Get a cookie value by name
     * @param {string} name 
     * @returns {string|null}
     */
    get: (name) => {
        try {
            const nameEQ = name + "=";
            const ca = document.cookie.split(';');
            for (let i = 0; i < ca.length; i++) {
                let c = ca[i];
                while (c.charAt(0) === ' ') c = c.substring(1, c.length);
                if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
            }
            return null;
        } catch (error) {
            console.error('Error getting cookie:', error);
            return null;
        }
    },

    /**
     * Delete a cookie by name
     * @param {string} name 
     */
    remove: (name) => {
        try {
            document.cookie = name + '=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
        } catch (error) {
            console.error('Error removing cookie:', error);
        }
    }
};
