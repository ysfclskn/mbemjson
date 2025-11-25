import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { GoalItem } from '../../components/GoalItem';
import { ProgressBar } from '../../components/ProgressBar';
import { COLORS, FONTS, SPACING } from '../../constants/theme';
import { useAlphabet } from '../../hooks/useAlphabet';
import { useProgress } from '../../hooks/useProgress';
// Actually, prompt asked for "congratulation modal or banner". Alert is simple.

export default function AlphabetDetailScreen() {
    const { letter } = useLocalSearchParams<{ letter: string }>();
    const router = useRouter();
    const { getDayByLetter, loading: alphabetLoading } = useAlphabet();
    const dayData = getDayByLetter(letter);
    const { progress, toggleGoal, isComplete, loading: progressLoading } = useProgress(letter);
    const [showConfetti, setShowConfetti] = React.useState(false);

    useEffect(() => {
        if (isComplete) {
            // Trigger something?
        }
    }, [isComplete]);

    if (alphabetLoading || progressLoading) {
        return (
            <View style={[styles.container, styles.center]}>
                <Text>Yükleniyor...</Text>
            </View>
        );
    }

    if (!dayData) {
        return (
            <View style={styles.container}>
                <Text>Day not found</Text>
            </View>
        );
    }

    const completedCount = progress.filter(p => p).length;
    const totalGoals = dayData.goals.length;
    const progressValue = totalGoals > 0 ? completedCount / totalGoals : 0;

    const handleToggle = async (index: number) => {
        await toggleGoal(index);
        // Check if this toggle completed the day
        const newProgress = [...progress];
        newProgress[index] = !newProgress[index];
        if (newProgress.every(p => p)) {
            Alert.alert("Tebrikler!", "Bu günün tüm hedeflerini tamamladın ve bir rozet kazandın! 🏆");
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <View style={styles.letterCircle}>
                        <Text style={styles.letter}>{dayData.letter}</Text>
                    </View>
                    <Text style={styles.dayTitle}>Gün {dayData.day}</Text>
                </View>

                <View style={styles.progressSection}>
                    <Text style={styles.progressText}>
                        İlerleme: {completedCount}/{totalGoals}
                    </Text>
                    <ProgressBar progress={progressValue} />
                </View>

                <View style={styles.goalsContainer}>
                    <Text style={styles.sectionTitle}>Hedefler</Text>
                    {dayData.goals.map((goal, index) => (
                        <GoalItem
                            key={index}
                            text={goal}
                            isCompleted={progress[index]}
                            onToggle={() => handleToggle(index)}
                        />
                    ))}
                </View>

                {isComplete && (
                    <View style={styles.completeBanner}>
                        <Text style={styles.completeText}>🎉 Gün Tamamlandı! 🎉</Text>
                    </View>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        padding: SPACING.m,
    },
    header: {
        alignItems: 'center',
        marginBottom: SPACING.l,
    },
    letterCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.s,
    },
    letter: {
        ...FONTS.bold,
        fontSize: 40,
        color: '#FFF',
    },
    dayTitle: {
        ...FONTS.bold,
        fontSize: 24,
        color: COLORS.text,
    },
    progressSection: {
        marginBottom: SPACING.l,
    },
    progressText: {
        ...FONTS.medium,
        marginBottom: SPACING.xs,
        color: COLORS.textLight,
    },
    goalsContainer: {
        backgroundColor: COLORS.cardBg,
        borderRadius: 16,
        padding: SPACING.m,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    sectionTitle: {
        ...FONTS.bold,
        fontSize: 18,
        marginBottom: SPACING.m,
        color: COLORS.text,
    },
    completeBanner: {
        marginTop: SPACING.l,
        backgroundColor: COLORS.secondary,
        padding: SPACING.m,
        borderRadius: 12,
        alignItems: 'center',
    },
    completeText: {
        ...FONTS.bold,
        color: COLORS.text,
        fontSize: 16,
    },
    center: {
        alignItems: 'center',
        justifyContent: 'center',
    },
});
