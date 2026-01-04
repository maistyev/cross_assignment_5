import { MD3LightTheme } from 'react-native-paper';
import { AppTheme } from '@/types/theme';

export const theme: AppTheme = {
    ...MD3LightTheme,
    colors: {
        ...MD3LightTheme.colors,
        primary: '#6200EE',
        primaryContainer: '#EADDFF',
        secondary: '#03DAC6',
        secondaryContainer: '#CEF6F2',
        background: '#F5F5F5',
        surface: '#FFFFFF',
        error: '#B00020',
        custom: {
            income: '#4CAF50',
            expense: '#F44336',
            warning: '#FFC107',
            success: '#4CAF50',
        }
    },
    roundness: 12,
};
