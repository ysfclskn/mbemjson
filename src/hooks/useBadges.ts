import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { StorageService } from '../services/storage';

export const useBadges = () => {
    const [badges, setBadges] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    const loadBadges = async () => {
        setLoading(true);
        const all = await StorageService.getAllBadges();
        setBadges(all);
        setLoading(false);
    };

    useFocusEffect(
        useCallback(() => {
            loadBadges();
        }, [])
    );

    return {
        badges,
        loading,
        refreshBadges: loadBadges
    };
};
