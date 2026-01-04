import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AppText } from '@/components/ui/AppText';
import { AppCard } from '@/components/ui/AppCard';
import { TransactionItem } from '@/components/features/TransactionItem';
import { LoadingSpinner } from '@/components/features/LoadingSpinner';
import { ErrorMessage } from '@/components/features/ErrorMessage';
import { Transaction } from '@/types';
import { useExchangeRates } from '@/hooks/useExchangeRates';
import { useCurrencyConverter } from '@/hooks/useCurrencyConverter';
import { getSelectedCurrency } from '@/services/exchangeRatesService';
import { formatCurrency, getCurrencySymbol } from '@/constants/currencies';

// ==========================================
// MOCK ДАНІ
// ==========================================

const mockBalance = 5005;

const mockRecentTransactions: Transaction[] = [
  {
    id: '1',
    amount: 250,
    type: 'expense' as const,
    category_id: 'cat-1',
    category_name: 'Їжа',
    category_icon: '🍕',
    category_color: '#FF6B6B',
    date: Math.floor(Date.now() / 1000) - 3600, // 1 година тому
    note: 'Обід у кафе',
    created_at: Math.floor(Date.now() / 1000),
  },
  {
    id: '2',
    amount: 3000,
    type: 'income' as const,
    category_id: 'cat-2',
    category_name: 'Зарплата',
    category_icon: '💰',
    category_color: '#4CAF50',
    date: Math.floor(Date.now() / 1000) - 86400, // 1 день тому
    created_at: Math.floor(Date.now() / 1000),
  },
  {
    id: '3',
    amount: 150,
    type: 'expense' as const,
    category_id: 'cat-3',
    category_name: 'Транспорт',
    category_icon: '🚗',
    category_color: '#2196F3',
    date: Math.floor(Date.now() / 1000) - 172800, // 2 дні тому
    note: 'Заправка авто',
    created_at: Math.floor(Date.now() / 1000),
  },
  {
    id: '4',
    amount: 89,
    type: 'expense' as const,
    category_id: 'cat-4',
    category_name: 'Розваги',
    category_icon: '🎬',
    category_color: '#FF9800',
    date: Math.floor(Date.now() / 1000) - 259200, // 3 дні тому
    note: 'Кіно',
    created_at: Math.floor(Date.now() / 1000),
  },
  {
    id: '5',
    amount: 320,
    type: 'expense' as const,
    category_id: 'cat-5',
    category_name: 'Комунальні',
    category_icon: '💡',
    category_color: '#9C27B0',
    date: Math.floor(Date.now() / 1000) - 432000, // 5 днів тому
    note: 'Електроенергія',
    created_at: Math.floor(Date.now() / 1000),
  },
];

export const HomeScreen = () => {
  // Стан для вибраної валюти
  const [selectedCurrency, setSelectedCurrency] = useState<string>('UAH');

  // Завантаження курсів валют з автоматичним fetch
  const { data: exchangeRates, loading, error, refresh } = useExchangeRates();
  const { convert } = useCurrencyConverter(exchangeRates);

  /**
   * Завантажує збережену валюту з AsyncStorage
   */
  const loadSelectedCurrency = useCallback(async () => {
    const currency = await getSelectedCurrency();
    setSelectedCurrency(currency);
  }, []);

  /**
   * Завантажуємо вибрану валюту при монтуванні
   */
  useEffect(() => {
    loadSelectedCurrency();
  }, [loadSelectedCurrency]);

  /**
   * Оновлюємо валюту кожного разу коли користувач повертається на цей екран
   * Це потрібно щоб побачити зміни після вибору валюти в ProfileScreen
   */
  useFocusEffect(
    useCallback(() => {
      loadSelectedCurrency();
    }, [loadSelectedCurrency])
  );

  /**
   * Конвертує суму з UAH у вибрану валюту
   */
  const convertAmount = useCallback((amount: number): number => {
    return convert(amount, 'UAH', selectedCurrency);
  }, [convert, selectedCurrency]);

  /**
   * Форматує суму з валютою
   */
  const formatAmount = useCallback((amount: number): string => {
    const convertedAmount = convertAmount(amount);
    return formatCurrency(convertedAmount, selectedCurrency);
  }, [convertAmount, selectedCurrency]);

  const convertedBalance = useMemo(() => {
    return convertAmount(mockBalance);
  }, [convertAmount, mockBalance, selectedCurrency, exchangeRates]);

  if (loading && !exchangeRates) {
    return <LoadingSpinner message="Завантаження курсів валют..." />;
  }

  if (error && !exchangeRates) {
    return (
      <ErrorMessage
        message={error.message || 'Не вдалося завантажити курси валют'}
        onRetry={refresh}
      />
    );
  }
  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={refresh} />
      }
    >
      <View style={styles.header}>
        <AppText variant="headlineMedium" style={styles.headerTitle}>
          Головна
        </AppText>
        {selectedCurrency !== 'UAH' && (
          <AppText variant="bodySmall" style={styles.currencyInfo}>
            Валюта: {selectedCurrency} {getCurrencySymbol(selectedCurrency)}
          </AppText>
        )}
      </View>

      <AppCard style={styles.balanceCard}>
        <AppText variant="labelMedium" style={styles.balanceLabel}>
          Загальний баланс
        </AppText>
        <AppText variant="displaySmall" style={styles.balanceAmount}>
          {formatCurrency(convertedBalance, selectedCurrency)}
        </AppText>
        {selectedCurrency !== 'UAH' && exchangeRates && (
          <AppText variant="bodySmall" style={styles.originalAmount}>
            (₴{mockBalance.toLocaleString('uk-UA')})
          </AppText>
        )}
      </AppCard>

      {error && exchangeRates && (
        <AppCard style={styles.warningCard}>
          <AppText variant="bodySmall" style={styles.warningText}>
            ⚠️ Використовуються кешовані курси валют від{' '}
            {new Date(exchangeRates.date).toLocaleDateString('uk-UA')}
          </AppText>
        </AppCard>
      )}

      <View style={styles.section}>
        <AppText variant="titleMedium" style={styles.sectionTitle}>
          Останні транзакції
        </AppText>

        <AppCard>
          {mockRecentTransactions.map((transaction, index) => {
            const convertedTransaction: Transaction = {
              ...transaction,
              amount: convertAmount(transaction.amount),
            };

            return (
              <View key={transaction.id}>
                <TransactionItem 
                  transaction={convertedTransaction}
                  currencySymbol={getCurrencySymbol(selectedCurrency)}
                />
                <View style={styles.transactionMeta}>
                  {selectedCurrency !== 'UAH' && (
                    <AppText variant="labelSmall" style={styles.originalTransactionAmount}>
                      (₴{transaction.amount.toLocaleString('uk-UA')})
                    </AppText>
                  )}
                </View>
                {index < mockRecentTransactions.length - 1 && <View style={styles.divider} />}
              </View>
            );
          })}
        </AppCard>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    padding: 16,
    paddingTop: 48,
    backgroundColor: '#6200EE',
  },
  headerTitle: {
    color: '#FFF',
  },
  currencyInfo: {
    color: '#E0E0E0',
    marginTop: 4,
  },
  balanceCard: {
    margin: 16,
    padding: 24,
    backgroundColor: '#6200EE',
    alignItems: 'center',
  },
  balanceLabel: {
    color: '#E0E0E0',
    marginBottom: 8,
  },
  balanceAmount: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  originalAmount: {
    color: '#E0E0E0',
    marginTop: 4,
  },
  warningCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#FFF3E0',
  },
  warningText: {
    color: '#E65100',
    textAlign: 'center',
  },
  section: {
    margin: 16,
    marginTop: 0,
  },
  sectionTitle: {
    marginBottom: 12,
    color: '#2A2A2A',
  },
  transactionMeta: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  originalTransactionAmount: {
    color: '#999',
    fontSize: 11,
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  hintCard: {
    margin: 16,
    padding: 16,
    backgroundColor: '#FFF3E0',
  },
  hintText: {
    color: '#E65100',
    textAlign: 'center',
  },
});
