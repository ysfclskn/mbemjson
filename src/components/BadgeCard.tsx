import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS, SPACING } from '../constants/theme';

interface BadgeCardProps {
    letter: string;
    day: number;
    date?: string; // Could be completion date if we tracked it
}

export const BadgeCard: React.FC<BadgeCardProps> = ({ letter, day }) => {
    return (
        <View style={styles.container}>
            <View style={styles.badgeCircle}>
                <Text style={styles.badgeIcon}>🏆</Text>
            </View>
            <Text style={styles.letter}>{letter}</Text>
            <Text style={styles.day}>Gün {day}</Text>
            <Text style={styles.label}>Tamamlandı</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '30%', // 3 columns
        backgroundColor: COLORS.cardBg,
        borderRadius: 12,
        padding: SPACING.s,
        alignItems: 'center',
        marginBottom: SPACING.m,
        marginHorizontal: '1.5%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    badgeCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.secondary,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.xs,
    },
    badgeIcon: {
        fontSize: 20,
    },
    letter: {
        ...FONTS.bold,
        fontSize: 18,
        color: COLORS.primary,
    },
    day: {
        ...FONTS.regular,
        fontSize: 12,
        color: COLORS.textLight,
    },
    label: {
        ...FONTS.medium,
        fontSize: 10,
        color: COLORS.success,
        marginTop: 2,
    },
});
