import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
    PROGRESS_PREFIX: 'progress_',
    BADGE_PREFIX: 'badge_',
    BADGES_ALL: 'badges_all',
};

export const StorageService = {
    async saveProgress(letter: string, progress: boolean[]) {
        try {
            await AsyncStorage.setItem(`${STORAGE_KEYS.PROGRESS_PREFIX}${letter}`, JSON.stringify(progress));
        } catch (e) {
            console.error('Failed to save progress', e);
        }
    },

    async getProgress(letter: string): Promise<boolean[] | null> {
        try {
            const json = await AsyncStorage.getItem(`${STORAGE_KEYS.PROGRESS_PREFIX}${letter}`);
            return json ? JSON.parse(json) : null;
        } catch (e) {
            console.error('Failed to get progress', e);
            return null;
        }
    },

    async saveBadge(letter: string) {
        try {
            await AsyncStorage.setItem(`${STORAGE_KEYS.BADGE_PREFIX}${letter}`, 'true');

            // Update all badges list
            const allBadges = await this.getAllBadges();
            if (!allBadges.includes(letter)) {
                allBadges.push(letter);
                await AsyncStorage.setItem(STORAGE_KEYS.BADGES_ALL, JSON.stringify(allBadges));
            }
        } catch (e) {
            console.error('Failed to save badge', e);
        }
    },

    async hasBadge(letter: string): Promise<boolean> {
        try {
            const val = await AsyncStorage.getItem(`${STORAGE_KEYS.BADGE_PREFIX}${letter}`);
            return val === 'true';
        } catch (e) {
            console.error('Failed to check badge', e);
            return false;
        }
    },

    async getAllBadges(): Promise<string[]> {
        try {
            const json = await AsyncStorage.getItem(STORAGE_KEYS.BADGES_ALL);
            return json ? JSON.parse(json) : [];
        } catch (e) {
            console.error('Failed to get all badges', e);
            return [];
        }
    },

    async getAllProgress(letters: string[]): Promise<{ [key: string]: boolean[] }> {
        try {
            const keys = letters.map(l => `${STORAGE_KEYS.PROGRESS_PREFIX}${l}`);
            const pairs = await AsyncStorage.multiGet(keys);
            const result: { [key: string]: boolean[] } = {};

            pairs.forEach(([key, value]) => {
                if (value) {
                    const letter = key.replace(STORAGE_KEYS.PROGRESS_PREFIX, '');
                    result[letter] = JSON.parse(value);
                }
            });

            return result;
        } catch (e) {
            console.error('Failed to get all progress', e);
            return {};
        }
    },

    async clearAll() {
        try {
            await AsyncStorage.clear();
        } catch (e) {
            console.error('Failed to clear storage', e);
        }
    }
};
