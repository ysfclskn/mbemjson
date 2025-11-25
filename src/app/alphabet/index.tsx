import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { DayCard } from '../../components/DayCard';
import { COLORS, SPACING } from '../../constants/theme';
import { useAllProgress } from '../../hooks/useAllProgress';
import { useAlphabet } from '../../hooks/useAlphabet';

export default function AlphabetListScreen() {
    const router = useRouter();
    const { alphabet, loading: alphabetLoading } = useAlphabet();
    const letters = React.useMemo(() => alphabet.map(d => d.letter), [alphabet]);
    const { progressMap, loading: progressLoading } = useAllProgress(letters);

    if (alphabetLoading || progressLoading) {
        return (
            <View style={[styles.container, styles.center]}>
                <Text>Yükleniyor...</Text>
            </View>
        );
    }

    const handlePress = (letter: string) => {
        router.push(`/alphabet/${letter}`);
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={alphabet}
                keyExtractor={(item) => item.letter}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => {
                    const progress = progressMap[item.letter] || [false, false, false];
                    const completedCount = progress.filter(p => p).length;
                    const isCompleted = completedCount === item.goals.length;

                    return (
                        <DayCard
                            letter={item.letter}
                            day={item.day}
                            completedCount={completedCount}
                            totalGoals={item.goals.length}
                            onPress={() => handlePress(item.letter)}
                            isCompleted={isCompleted}
                        />
                    );
                }}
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
        padding: SPACING.m,
    },
    center: {
        alignItems: 'center',
        justifyContent: 'center',
    },
});
