import React from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS } from '../constants/theme';

interface ProgressBarProps {
    progress: number; // 0 to 1
    height?: number;
    color?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
    progress,
    height = 8,
    color = COLORS.success
}) => {
    return (
        <View style={[styles.container, { height }]}>
            <View
                style={[
                    styles.fill,
                    {
                        width: `${Math.min(Math.max(progress, 0), 1) * 100}%`,
                        backgroundColor: color
                    }
                ]}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: COLORS.inactive,
        borderRadius: 4,
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
        borderRadius: 4,
    },
});
