import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import localAlphabetData from '../data/alphabet.json';
import { API_URLS, CACHE_KEYS, DataService } from '../services/data';
import { AlphabetData, DayData } from '../types/alphabet';

export const useAlphabet = () => {
    const [alphabet, setAlphabet] = useState<DayData[]>([]);
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        setLoading(true);
        const data = await DataService.getData<AlphabetData>(
            CACHE_KEYS.ALPHABET_DATA,
            API_URLS.ALPHABET,
            localAlphabetData as unknown as AlphabetData
        );
        setAlphabet(data.alphabet);
        setLoading(false);
    };

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const getDayByLetter = (letter: string): DayData | undefined => {
        return alphabet.find(d => d.letter === letter);
    };

    return {
        alphabet,
        loading,
        getDayByLetter,
        refresh: loadData
    };
};
