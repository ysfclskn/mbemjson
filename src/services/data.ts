import AsyncStorage from '@react-native-async-storage/async-storage';

// Placeholder URLs - these would be real endpoints in production
export const API_URLS = {
    ALPHABET: 'https://raw.githubusercontent.com/ysfclskn/mbemjson/master/alphabet.json',
    ACTIVITIES: 'https://raw.githubusercontent.com/ysfclskn/mbemjson/master/activities.json',
};

export const CACHE_KEYS = {
    ALPHABET_DATA: 'cache_alphabet_data',
    ACTIVITIES_DATA: 'cache_activities_data',
};

export const DataService = {
    /**
     * Generic method to fetch data with local caching strategy.
     * 1. Try to fetch from remote URL.
     * 2. If success, save to AsyncStorage and return data.
     * 3. If fail, try to load from AsyncStorage.
     * 4. If empty in storage, return fallback data.
     */
    async getData<T>(key: string, url: string, fallback: T): Promise<T> {
        try {
            // 1. Try Remote
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 5000); // 5s timeout

            const response = await fetch(url, { signal: controller.signal });
            clearTimeout(timeoutId);

            if (response.ok) {
                const data = await response.json();
                // 2. Save to Cache
                await AsyncStorage.setItem(key, JSON.stringify(data));
                return data;
            } else {
                throw new Error(`Remote fetch failed: ${response.status}`);
            }
        } catch (error) {
            console.warn(`[DataService] Fetch failed for ${url}, falling back to cache.`, error);

            // 3. Try Cache
            try {
                const cached = await AsyncStorage.getItem(key);
                if (cached) {
                    return JSON.parse(cached);
                }
            } catch (cacheError) {
                console.error(`[DataService] Cache read failed for ${key}`, cacheError);
            }

            // 4. Return Fallback
            return fallback;
        }
    }
};
