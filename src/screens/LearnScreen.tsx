import React from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppText } from '@/components/ui/AppText';
import { AppCard } from '@/components/ui/AppCard';
import { ProgressBar } from '@/components/features/ProgressBar';
import { LESSONS } from '@/constants/lessons';
import { SCREENS } from '@/navigation/screens.constants';
import { RootStackParamList } from '@/navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;


// Mock прогресу
const completedLessons = ['basics-1', 'basics-2'];

export const LearnScreen = () => {
  const navigation = useNavigation<NavigationProp>();

  const progress = completedLessons.length / LESSONS.length;

  return (
    <ScrollView style={styles.container}>
      {/* Заголовок */}
      <View style={styles.header}>
        <AppText variant="headlineMedium" style={styles.headerTitle}>
          Навчання
        </AppText>
      </View>

      {/* Загальний прогрес */}
      <AppCard style={styles.progressCard}>
        <View style={styles.progressHeader}>
          <AppText variant="titleMedium">Загальний прогрес</AppText>
          <AppText variant="titleSmall" style={styles.progressText}>
            {completedLessons.length} / {LESSONS.length}
          </AppText>
        </View>
        <ProgressBar progress={progress} />
      </AppCard>

      {/* Список уроків */}
      <View style={styles.section}>
        {LESSONS.map((lesson) => {
          const isCompleted = completedLessons.includes(lesson.id);

          return (
            <AppCard
              key={lesson.id}
              style={styles.lessonCard}
              onPress={() => {
                /**
                 * НАВІГАЦІЯ ДО ЕКРАНУ УРОКУ
                 *
                 * Використовуємо:
                 * - SCREENS.LESSON - константа замість хардкоденого рядка "Lesson"
                 * - navigation.navigate() - метод для переходу між екранами
                 * - { lessonId: lesson.id } - передача параметра до LessonScreen
                 *
                 * Параметр lessonId буде доступний в LessonScreen через route.params
                 */
                navigation.navigate(SCREENS.LESSON, {
                  lessonId: lesson.id,
                });
              }}
            >
              <View style={styles.lessonContent}>
                <View>
                  <AppText variant="titleMedium">{lesson.title}</AppText>
                  <AppText variant="bodySmall" style={styles.lessonDescription}>
                    {lesson.description}
                  </AppText>
                </View>

                {isCompleted && (
                  <AppText variant="labelLarge" style={styles.completedBadge}>
                    ✓ Завершено
                  </AppText>
                )}
              </View>
            </AppCard>
          );
        })}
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
  progressCard: {
    margin: 16,
    padding: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressText: {
    color: '#6200EE',
    fontWeight: 'bold',
  },
  section: {
    padding: 16,
    paddingTop: 0,
  },
  lessonCard: {
    marginBottom: 12,
  },
  lessonContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lessonDescription: {
    color: '#666',
    marginTop: 4,
  },
  completedBadge: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
});
