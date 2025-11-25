import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { StorageService } from '../services/storage';

export const useAllProgress = (letters: string[]) => {
    const [progressMap, setProgressMap] = useState<{ [key: string]: boolean[] }>({});
    const [loading, setLoading] = useState(true);

    const loadAll = useCallback(async () => {
        if (letters.length === 0) return;
        setLoading(true);
        const data = await StorageService.getAllProgress(letters);
        setProgressMap(data);
        setLoading(false);
    }, [letters]);

    useFocusEffect(
        useCallback(() => {
            loadAll();
        }, [loadAll])
    );

    return {
        progressMap,
        loading,
        refresh: loadAll
    };
};
