import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ActivityCard } from '../../components/ActivityCard';
import { COLORS, SPACING } from '../../constants/theme';
import { useActivities } from '../../hooks/useActivities';

export default function ActivitiesListScreen() {
    const router = useRouter();
    const { activities, loading } = useActivities();

    const handlePress = (id: string) => {
        router.push(`/activities/${id}`);
    };

    if (loading) {
        return (
            <View style={[styles.container, styles.center]}>
                <Text>Yükleniyor...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={activities}
                keyExtractor={(item) => item.id}
                numColumns={2}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <ActivityCard
                        activity={item}
                        onPress={() => handlePress(item.id)}
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    listContent: {
        padding: SPACING.s,
    },
    center: {
        alignItems: 'center',
        justifyContent: 'center',
    },
});
