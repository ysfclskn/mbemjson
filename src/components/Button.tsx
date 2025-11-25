import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { COLORS, FONTS, SPACING } from '../constants/theme';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
    loading?: boolean;
    disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    loading = false,
    disabled = false
}) => {
    const getBgColor = () => {
        if (disabled) return COLORS.inactive;
        if (variant === 'primary') return COLORS.primary;
        if (variant === 'secondary') return COLORS.secondary;
        return 'transparent';
    };

    const getTextColor = () => {
        if (disabled) return '#999';
        if (variant === 'outline') return COLORS.primary;
        if (variant === 'secondary') return COLORS.text; // Gold bg needs dark text
        return '#FFF';
    };

    return (
        <TouchableOpacity
            style={[
                styles.container,
                { backgroundColor: getBgColor(), borderColor: COLORS.primary, borderWidth: variant === 'outline' ? 1 : 0 }
            ]}
            onPress={onPress}
            disabled={disabled || loading}
        >
            {loading ? (
                <ActivityIndicator color={getTextColor()} />
            ) : (
                <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: SPACING.m,
        paddingHorizontal: SPACING.l,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        ...FONTS.bold,
        fontSize: 16,
    },
});
