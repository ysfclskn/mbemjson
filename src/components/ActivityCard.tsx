import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { Activity } from '../types/activity';

interface ActivityCardProps {
    activity: Activity;
    onPress: () => void;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({ activity, onPress }) => {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <Image source={{ uri: activity.thumbnailUrl }} style={styles.thumbnail} />
            <View style={styles.info}>
                <Text style={styles.title} numberOfLines={2}>{activity.title}</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.cardBg,
        borderRadius: 12,
        margin: SPACING.s,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        overflow: 'hidden',
    },
    thumbnail: {
        width: '100%',
        height: 120,
        resizeMode: 'cover',
    },
    info: {
        padding: SPACING.s,
    },
    title: {
        ...FONTS.medium,
        fontSize: 14,
        color: COLORS.text,
    },
});
