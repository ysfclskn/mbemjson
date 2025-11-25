import { ResizeMode, Video } from 'expo-av';
import { Stack, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../constants/theme';
import { useActivities } from '../../hooks/useActivities';

export default function ActivityDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { getActivityById, loading } = useActivities();
    const activity = getActivityById(id);
    const video = React.useRef(null);

    if (loading) {
        return (
            <View style={[styles.container, styles.center]}>
                <Text>Yükleniyor...</Text>
            </View>
        );
    }

    if (!activity) {
        return (
            <View style={styles.container}>
                <Text>Activity not found</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: activity.title }} />
            <View style={styles.videoContainer}>
                <Video
                    ref={video}
                    style={styles.video}
                    source={{
                        uri: activity.videoUrl,
                    }}
                    useNativeControls={true}
                    resizeMode={ResizeMode.CONTAIN}
                    isLooping={false}
                    onError={(error) => console.log("Video Error:", error)}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000', // Black background for video focus
        justifyContent: 'center', // Vertically center
    },
    videoContainer: {
        width: '100%',
        aspectRatio: 16 / 9,
        backgroundColor: '#000',
    },
    video: {
        flex: 1,
    },
    center: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.background, // Keep light background for loading
    },
});
