import React from 'react';
import { View, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { AppText } from '../ui/AppText';
import { theme } from '../../constants/theme';
import { Currency } from '../../types/api';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface CurrencySelectorProps {
  currencies: Currency[];
  selectedCurrency: string;
  onSelectCurrency: (currencyCode: string) => void;
  getRate?: (currencyCode: string) => number | null;
}

/**
 * Компонент для вибору валюти
 * @param currencies - список доступних валют
 * @param selectedCurrency - код поточної вибраної валюти
 * @param onSelectCurrency - callback при виборі валюти
 * @param getRate - функція для отримання курсу конкретної валюти
 */
export const CurrencySelector: React.FC<CurrencySelectorProps> = ({
  currencies,
  selectedCurrency,
  onSelectCurrency,
  getRate,
}) => {
  const renderCurrencyItem = ({ item }: { item: Currency }) => {
    const isSelected = item.code === selectedCurrency;
    const exchangeRate = getRate ? getRate(item.code) : null;

    return (
      <TouchableOpacity
        style={[styles.currencyItem, isSelected && styles.selectedItem]}
        onPress={() => onSelectCurrency(item.code)}
        activeOpacity={0.7}
      >
        <View style={styles.currencyInfo}>
          <AppText style={styles.flag} variant="displaySmall">
            {item.flag}
          </AppText>
          <View style={styles.currencyDetails}>
            <AppText style={styles.currencyCode} variant="titleMedium">
              {item.code}
            </AppText>
            <AppText style={styles.currencyName} variant="bodyMedium">
              {item.name}
            </AppText>
            {exchangeRate && item.code !== 'UAH' && (
              <AppText style={styles.rate} variant="bodySmall">
                1 UAH = {exchangeRate.toFixed(4)} {item.symbol}
              </AppText>
            )}
          </View>
        </View>
        {isSelected && (
          <MaterialCommunityIcons
            name="check-circle"
            size={24}
            color={theme.colors.primary}
          />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={currencies}
      renderItem={renderCurrencyItem}
      keyExtractor={(item) => item.code}
      style={styles.list}
      contentContainerStyle={styles.listContent}
      scrollEnabled={false}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    width: '100%',
  },
  listContent: {
    gap: 8,
  },
  currencyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedItem: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryContainer,
  },
  currencyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  flag: {
    fontSize: 32,
    marginRight: 12,
  },
  currencyDetails: {
    flex: 1,
  },
  currencyCode: {
    fontWeight: 'bold',
    color: theme.colors.onSurface,
  },
  currencyName: {
    color: theme.colors.onSurfaceVariant,
    marginTop: 2,
  },
  rate: {
    color: theme.colors.primary,
    marginTop: 4,
  },
});
