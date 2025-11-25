import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { BadgeCard } from '../../components/BadgeCard';
import { COLORS, FONTS, SPACING } from '../../constants/theme';
import { useAlphabet } from '../../hooks/useAlphabet';
import { useBadges } from '../../hooks/useBadges';

export default function BadgesScreen() {
    const { badges, loading } = useBadges();
    const { getDayByLetter } = useAlphabet();

    if (loading) {
        return (
            <View style={styles.container}>
                <Text>Yükleniyor...</Text>
            </View>
        );
    }

    if (badges.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyTitle}>Henüz Rozet Yok</Text>
                <Text style={styles.emptyText}>
                    Rozet kazanmak için günlerin hedeflerini tamamla!
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={badges}
                keyExtractor={(item) => item}
                numColumns={3}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => {
                    const dayData = getDayByLetter(item);
                    if (!dayData) return null;

                    return (
                        <BadgeCard
                            letter={item}
                            day={dayData.day}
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
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: SPACING.xl,
    },
    emptyTitle: {
        ...FONTS.bold,
        fontSize: 24,
        color: COLORS.text,
        marginBottom: SPACING.s,
    },
    emptyText: {
        ...FONTS.medium,
        fontSize: 16,
        color: COLORS.textLight,
        textAlign: 'center',
    },
});
