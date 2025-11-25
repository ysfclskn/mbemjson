import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components/Button';
import { COLORS, FONTS, SPACING } from '../constants/theme';

export default function HomeScreen() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>Hoş Geldin Ramazan</Text>
                    <Text style={styles.subtitle}>Ramazan Alfabesi ile her gün yeni bir hedef.</Text>
                </View>

                <View style={styles.animationContainer}>
                    <LottieView
                        source={require('../assets/lottie/ramadan.json')}
                        autoPlay
                        loop
                        style={styles.lottie}
                    />
                </View>

                <View style={styles.actions}>
                    <Button
                        title="Ramazan Alfabesine Başla"
                        onPress={() => router.push('/alphabet')}
                        variant="primary"
                    />
                    <View style={{ height: SPACING.m }} />
                    <Button
                        title="Rozetlerim"
                        onPress={() => router.push('/badges')}
                        variant="secondary"
                    />
                    <View style={{ height: SPACING.m }} />
                    <Button
                        title="Ramazan Etkinlikleri"
                        onPress={() => router.push('/activities')}
                        variant="outline"
                    />
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        flex: 1,
        padding: SPACING.l,
        justifyContent: 'space-between',
    },
    header: {
        alignItems: 'center',
        marginTop: SPACING.xl,
    },
    title: {
        ...FONTS.bold,
        fontSize: 32,
        color: COLORS.primary,
        textAlign: 'center',
        marginBottom: SPACING.s,
    },
    subtitle: {
        ...FONTS.medium,
        fontSize: 18,
        color: COLORS.textLight,
        textAlign: 'center',
    },
    animationContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    lottie: {
        width: 200,
        height: 200,
    },
    actions: {
        marginBottom: SPACING.xl,
    },
});
