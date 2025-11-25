import { useEffect, useState } from 'react';
import { StorageService } from '../services/storage';

export const useProgress = (letter: string) => {
    const [progress, setProgress] = useState<boolean[]>([false, false, false]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProgress();
    }, [letter]);

    const loadProgress = async () => {
        setLoading(true);
        const saved = await StorageService.getProgress(letter);
        if (saved) {
            setProgress(saved);
        } else {
            setProgress([false, false, false]);
        }
        setLoading(false);
    };

    const toggleGoal = async (index: number) => {
        const newProgress = [...progress];
        newProgress[index] = !newProgress[index];
        setProgress(newProgress);
        await StorageService.saveProgress(letter, newProgress);

        // Check for badge
        if (newProgress.every(p => p)) {
            await StorageService.saveBadge(letter);
        }
    };

    return {
        progress,
        loading,
        toggleGoal,
        isComplete: progress.every(p => p)
    };
};
