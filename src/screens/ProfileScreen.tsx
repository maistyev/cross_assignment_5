import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { AppText } from '@/components/ui/AppText';
import { AppCard } from '@/components/ui/AppCard';
import { ProgressBar } from '@/components/features/ProgressBar';
import { CurrencySelector } from '@/components/features/CurrencySelector';
import { LoadingSpinner } from '@/components/features/LoadingSpinner';
import { useExchangeRates } from '@/hooks/useExchangeRates';
import { useCurrencyConverter } from '@/hooks/useCurrencyConverter';
import { CURRENCIES } from '@/constants/currencies';
import { saveSelectedCurrency, getSelectedCurrency } from '@/services/exchangeRatesService';


// Mock даних профілю
const mockProfile = {
  level: 5,
  xp: 750,
  xpToNextLevel: 1000,
  currentStreak: 7,
  longestStreak: 15,
  unlockedAchievements: ['first-lesson', 'streak-7', 'level-5'],
};

const mockAchievements = [
  {
    id: 'first-lesson',
    title: 'Перший урок',
    description: 'Завершено перший урок',
    icon: '🎓',
  },
  {
    id: 'streak-7',
    title: 'Тиждень навчання',
    description: '7 днів поспіль',
    icon: '🔥',
  },
  {
    id: 'level-5',
    title: 'Рівень 5',
    description: 'Досягнуто 5 рівень',
    icon: '⭐',
  },
];

export const ProfileScreen = () => {
  const xpProgress = mockProfile.xp / mockProfile.xpToNextLevel;

  // Стан для вибраної валюти
  const [selectedCurrency, setSelectedCurrency] = useState<string>('UAH');

  // Завантаження курсів валют
  const { data: exchangeRates, loading: ratesLoading } = useExchangeRates();
  const { getRate } = useCurrencyConverter(exchangeRates);

  /**
   * Завантажуємо вибрану валюту при монтуванні
   */
  useEffect(() => {
    loadSelectedCurrency();
  }, []);

  /**
   * Завантажує збережену валюту з AsyncStorage
   */
  const loadSelectedCurrency = async () => {
    const currency = await getSelectedCurrency();
    setSelectedCurrency(currency);
  };

  /**
   * Обробник вибору валюти
   * Зберігає вибір в AsyncStorage
   */
  const handleCurrencySelect = async (currencyCode: string) => {
    setSelectedCurrency(currencyCode);
    await saveSelectedCurrency(currencyCode);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <AppText variant="headlineMedium" style={styles.headerTitle}>
          Профіль
        </AppText>
      </View>

      <AppCard style={styles.levelCard}>
        <View style={styles.levelHeader}>
          <AppText variant="displaySmall" style={styles.levelNumber}>
            {mockProfile.level}
          </AppText>
          <View style={styles.levelInfo}>
            <AppText variant="titleLarge">Рівень</AppText>
            <AppText variant="bodyMedium" style={styles.xpText}>
              {mockProfile.xp} / {mockProfile.xpToNextLevel} XP
            </AppText>
          </View>
        </View>
        <ProgressBar progress={xpProgress} color="#FFD700" />
      </AppCard>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <AppCard style={styles.statCard}>
            <AppText variant="displaySmall" style={styles.statNumber}>
              🔥 {mockProfile.currentStreak}
            </AppText>
            <AppText variant="labelMedium" style={styles.statLabel}>
              Поточна серія
            </AppText>
          </AppCard>
        </View>

        <View style={styles.statItem}>
          <AppCard style={styles.statCard}>
            <AppText variant="displaySmall" style={styles.statNumber}>
              ⚡ {mockProfile.longestStreak}
            </AppText>
            <AppText variant="labelMedium" style={styles.statLabel}>
              Найдовша серія
            </AppText>
          </AppCard>
        </View>
      </View>

      <View style={styles.section}>
        <AppText variant="titleMedium" style={styles.sectionTitle}>
          Валюта
        </AppText>

        <AppCard style={styles.currencyCard}>
          <AppText variant="bodyMedium" style={styles.currencyDescription}>
            Виберіть валюту для відображення балансу та транзакцій
          </AppText>

          {ratesLoading ? (
            <LoadingSpinner message="Завантаження курсів..." size="small" />
          ) : (
            <CurrencySelector
              currencies={CURRENCIES}
              selectedCurrency={selectedCurrency}
              onSelectCurrency={handleCurrencySelect}
              getRate={getRate}
            />
          )}
        </AppCard>
      </View>

      <View style={styles.section}>
        <AppText variant="titleMedium" style={styles.sectionTitle}>
          Досягнення
        </AppText>

        {mockAchievements.map((achievement) => (
          <AppCard key={achievement.id} style={styles.achievementCard}>
            <View style={styles.achievementContent}>
              <AppText variant="displaySmall" style={styles.achievementIcon}>
                {achievement.icon}
              </AppText>
              <View style={styles.achievementInfo}>
                <AppText variant="titleMedium">{achievement.title}</AppText>
                <AppText variant="bodySmall" style={styles.achievementDescription}>
                  {achievement.description}
                </AppText>
              </View>
            </View>
          </AppCard>
        ))}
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
  levelCard: {
    margin: 16,
    padding: 20,
  },
  levelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  levelNumber: {
    color: '#6200EE',
    fontWeight: 'bold',
    marginRight: 16,
  },
  levelInfo: {
    flex: 1,
  },
  xpText: {
    color: '#666',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  statItem: {
    flex: 1,
    marginHorizontal: 4,
  },
  statCard: {
    padding: 16,
    alignItems: 'center',
  },
  statNumber: {
    marginBottom: 8,
  },
  statLabel: {
    color: '#666',
    textAlign: 'center',
  },
  section: {
    margin: 16,
  },
  sectionTitle: {
    marginBottom: 12,
    color: '#2A2A2A',
  },
  achievementCard: {
    marginBottom: 12,
    padding: 16,
  },
  achievementContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  achievementIcon: {
    marginRight: 16,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementDescription: {
    color: '#666',
    marginTop: 4,
  },
  currencyCard: {
    padding: 16,
  },
  currencyDescription: {
    color: '#666',
    marginBottom: 16,
    textAlign: 'center',
  },
});
