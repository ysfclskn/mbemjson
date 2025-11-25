import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { ProgressBar } from './ProgressBar';

interface DayCardProps {
    letter: string;
    day: number;
    completedCount: number; // 0, 1, 2, 3
    totalGoals: number;
    onPress: () => void;
    isCompleted: boolean;
}

export const DayCard: React.FC<DayCardProps> = ({
    letter,
    day,
    completedCount,
    totalGoals,
    onPress,
    isCompleted
}) => {
    const progress = totalGoals > 0 ? completedCount / totalGoals : 0;

    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <View style={styles.header}>
                <View style={styles.letterContainer}>
                    <Text style={styles.letter}>{letter}</Text>
                </View>
                <View style={styles.info}>
                    <Text style={styles.day}>Gün {day}</Text>
                    <Text style={styles.status}>
                        {completedCount}/{totalGoals} Tamamlandı
                    </Text>
                </View>
                {isCompleted && (
                    <View style={styles.badgeIcon}>
                        <Text>🏆</Text>
                    </View>
                )}
            </View>
            <View style={styles.progressContainer}>
                <ProgressBar progress={progress} color={isCompleted ? COLORS.secondary : COLORS.success} />
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.cardBg,
        borderRadius: 16,
        padding: SPACING.m,
        marginBottom: SPACING.m,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.s,
    },
    letterContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: SPACING.m,
    },
    letter: {
        ...FONTS.bold,
        fontSize: 24,
        color: '#FFF',
    },
    info: {
        flex: 1,
    },
    day: {
        ...FONTS.bold,
        fontSize: 16,
        color: COLORS.text,
    },
    status: {
        ...FONTS.regular,
        fontSize: 12,
        color: COLORS.textLight,
    },
    badgeIcon: {
        marginLeft: SPACING.s,
    },
    progressContainer: {
        marginTop: SPACING.xs,
    },
});
