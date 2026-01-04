import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppText } from '@/components/ui/AppText';
import { AppCard } from '@/components/ui/AppCard';
import { AppButton } from '@/components/ui/AppButton';
import { LESSONS, QUIZZES } from '@/constants/lessons';
import { SCREENS } from '@/navigation/screens.constants';
import { RootStackParamList } from '@/navigation';

type LessonScreenRouteProp = RouteProp<RootStackParamList, 'Lesson'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const LessonScreen = () => {
  const [currentPage, setCurrentPage] = useState(0);

  /**
   * ОТРИМАННЯ ПАРАМЕТРА З ROUTE
   *
   * useRoute<LessonScreenRouteProp>() - хук для доступу до route об'єкту
   * route.params - об'єкт з параметрами, переданими при навігації
   * lessonId - конкретний параметр, переданий з LearnScreen
   */
  const route = useRoute<LessonScreenRouteProp>();
  const { lessonId } = route.params; 
  const navigation = useNavigation<NavigationProp>();

  // Пошук уроку за переданим ID
  const lesson = LESSONS.find((l) => l.id === lessonId);

  // Перевірка чи урок має квіз
  const quiz = QUIZZES.find((q) => q.lessonId === lessonId);

  // Обробка випадку, коли урок не знайдено
  if (!lesson) {
    return (
      <View style={styles.container}>
        <AppText variant="headlineMedium">Урок не знайдено</AppText>
        <AppButton mode="outlined" onPress={() => navigation.goBack()}>
          Повернутися
        </AppButton>
      </View>
    );
  }

  const totalPages = lesson.content.length;
  const isLastPage = currentPage === totalPages - 1;

  /**
   * Рендеринг сторінки уроку залежно від типу
   */
  const renderPage = (page: typeof lesson.content[0]) => {
    switch (page.type) {
      case 'text':
        return <AppText variant="bodyLarge">{page.content}</AppText>;

      case 'tip':
        return (
          <View style={styles.tipContainer}>
            <AppText variant="labelLarge" style={styles.tipLabel}>
              💡 Порада
            </AppText>
            <AppText variant="bodyMedium">{page.content}</AppText>
          </View>
        );

      case 'example':
        return (
          <View style={styles.exampleContainer}>
            <AppText variant="labelLarge" style={styles.exampleLabel}>
              📝 Приклад
            </AppText>
            <AppText variant="bodyMedium">{page.content}</AppText>
          </View>
        );

      default:
        return <AppText variant="bodyLarge">{String(page.content)}</AppText>;
    }
  };

  const handleComplete = () => {
    console.log('Урок завершено:', lessonId);

    if (quiz) {
      /**
       * НАВІГАЦІЯ ДО КВІЗУ З ПЕРЕДАЧЕЮ ПАРАМЕТРА
       *
       * Передаємо lessonId до QuizScreen, щоб він знав який квіз завантажувати
       */
      navigation.navigate(SCREENS.QUIZ, {
        lessonId,
      });
    } else {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <AppButton
          mode="text"
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          ← Назад
        </AppButton>
        <AppText variant="titleMedium" style={styles.headerTitle}>
          {lesson.title}
        </AppText>
      </View>

      <ScrollView style={styles.content}>
        <AppCard style={styles.contentCard}>
          {renderPage(lesson.content[currentPage])}
        </AppCard>

        <View style={styles.paginationContainer}>
          {lesson.content.map((_, index) => (
            <View
              key={index}
              style={[
                styles.paginationDot,
                index === currentPage && styles.paginationDotActive,
              ]}
            />
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {currentPage > 0 && (
          <AppButton
            mode="outlined"
            style={styles.footerButton}
            onPress={() => setCurrentPage(currentPage - 1)}
          >
            Назад
          </AppButton>
        )}

        {!isLastPage ? (
          <AppButton
            mode="contained"
            style={styles.footerButton}
            onPress={() => setCurrentPage(currentPage + 1)}
          >
            Далі
          </AppButton>
        ) : (
          <AppButton
            mode="contained"
            style={styles.footerButton}
            onPress={handleComplete}
          >
            {quiz ? 'Пройти квіз' : 'Завершити'}
          </AppButton>
        )}
      </View>
    </View>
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
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  headerTitle: {
    color: '#FFF',
  },
  content: {
    flex: 1,
  },
  contentCard: {
    margin: 16,
    padding: 24,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 4,
  },
  paginationDotActive: {
    backgroundColor: '#6200EE',
    width: 24,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  footerButton: {
    flex: 1,
    marginHorizontal: 8,
  },
  tipContainer: {
    backgroundColor: '#FFF9C4',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#F9A825',
  },
  tipLabel: {
    color: '#F57F17',
    marginBottom: 8,
  },
  exampleContainer: {
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#1976D2',
  },
  exampleLabel: {
    color: '#0D47A1',
    marginBottom: 8,
  },
});
