import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import localActivitiesData from '../data/activities.json';
import { API_URLS, CACHE_KEYS, DataService } from '../services/data';
import { Activity } from '../types/activity';

interface ActivitiesData {
    activities: Activity[];
}

export const useActivities = () => {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        setLoading(true);
        const data = await DataService.getData<ActivitiesData>(
            CACHE_KEYS.ACTIVITIES_DATA,
            API_URLS.ACTIVITIES,
            localActivitiesData as ActivitiesData
        );
        setActivities(data.activities);
        setLoading(false);
    };

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const getActivityById = (id: string): Activity | undefined => {
        return activities.find(a => a.id === id);
    };

    return {
        activities,
        loading,
        getActivityById,
        refresh: loadData
    };
};
