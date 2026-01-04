import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';

interface ProgressBarProps {
    progress: number; // 0 to 1
    color?: string;
    height?: number;
    style?: ViewStyle;
}

export const ProgressBar = React.memo(({ progress, color, height = 8, style }: ProgressBarProps) => {
    const theme = useTheme();
    const activeColor = color || theme.colors.primary;

    return (
        <View style={[styles.container, { height, backgroundColor: theme.colors.surfaceVariant }, style]}>
            <View
                style={[
                    styles.fill,
                    {
                        width: `${Math.min(Math.max(progress, 0), 1) * 100}%`,
                        backgroundColor: activeColor,
                    }
                ]}
            />
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        width: '100%',
        borderRadius: 999,
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
        borderRadius: 999,
    },
});
