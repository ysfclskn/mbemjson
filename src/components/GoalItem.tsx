import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONTS, SPACING } from '../constants/theme';

interface GoalItemProps {
    text: string;
    isCompleted: boolean;
    onToggle: () => void;
}

export const GoalItem: React.FC<GoalItemProps> = ({ text, isCompleted, onToggle }) => {
    return (
        <TouchableOpacity style={styles.container} onPress={onToggle}>
            <View style={[styles.checkbox, isCompleted && styles.checkboxChecked]}>
                {isCompleted && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={[styles.text, isCompleted && styles.textCompleted]}>{text}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: SPACING.m,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.inactive,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: COLORS.primary,
        marginRight: SPACING.m,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxChecked: {
        backgroundColor: COLORS.primary,
    },
    checkmark: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: 'bold',
    },
    text: {
        ...FONTS.medium,
        fontSize: 16,
        color: COLORS.text,
        flex: 1,
    },
    textCompleted: {
        textDecorationLine: 'line-through',
        color: COLORS.textLight,
    },
});
