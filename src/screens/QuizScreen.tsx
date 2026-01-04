import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppText } from '@/components/ui/AppText';
import { AppCard } from '@/components/ui/AppCard';
import { AppButton } from '@/components/ui/AppButton';
import { QUIZZES } from '@/constants/lessons';
import { RootStackParamList } from '@/navigation';

type QuizScreenRouteProp = RouteProp<RootStackParamList, 'Quiz'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const QuizScreen = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  /**
   * ОТРИМАННЯ ПАРАМЕТРА lessonId
   * Переданого з LessonScreen для завантаження відповідного квізу
   */
  const route = useRoute<QuizScreenRouteProp>();
  const { lessonId } = route.params;

  const navigation = useNavigation<NavigationProp>();

  // Пошук квізу за lessonId
  const quiz = QUIZZES.find((q) => q.lessonId === lessonId);

  if (!quiz) {
    return (
      <View style={styles.container}>
        <AppText variant="headlineMedium">Квіз не знайдено</AppText>
        <AppButton mode="outlined" onPress={() => navigation.goBack()}>
          Повернутися
        </AppButton>
      </View>
    );
  }

  const question = quiz.questions[currentQuestion];
  const totalQuestions = quiz.questions.length;
  const isLastQuestion = currentQuestion === totalQuestions - 1;

  const handleAnswer = () => {
    if (selectedAnswer === question.correctAnswer) {
      setCorrectAnswers(correctAnswers + 1);
    }

    if (isLastQuestion) {
      const score = Math.round(((correctAnswers + (selectedAnswer === question.correctAnswer ? 1 : 0)) / totalQuestions) * 100);

      /**
       * ЗАМІСТЬ REDUX:
       * Просто логується результат
       */
      console.log('Результат квізу:', {
        lessonId,
        score,
        correctAnswers,
        totalQuestions,
      });

      setIsFinished(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    }
  };

  if (isFinished) {
    const score = Math.round((correctAnswers / totalQuestions) * 100);

    return (
      <View style={styles.container}>
        <View style={styles.resultContainer}>
          <AppText variant="displayMedium" style={styles.resultScore}>
            {score}%
          </AppText>
          <AppText variant="titleLarge" style={styles.resultText}>
            Правильних відповідей: {correctAnswers} з {totalQuestions}
          </AppText>

          <AppButton
            mode="contained"
            style={styles.resultButton}
            onPress={() => navigation.goBack()}
          >
            Повернутися
          </AppButton>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <AppButton
          mode="text"
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          ← Вийти
        </AppButton>
        <AppText variant="titleMedium" style={styles.headerTitle}>
          Питання {currentQuestion + 1} з {totalQuestions}
        </AppText>
      </View>

      <ScrollView style={styles.content}>
        <AppCard style={styles.questionCard}>
          <AppText variant="titleLarge">{question.question}</AppText>
        </AppCard>

        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.option,
                selectedAnswer === index && styles.optionSelected,
              ]}
              onPress={() => setSelectedAnswer(index)}
            >
              <AppText
                variant="bodyLarge"
                style={[
                  styles.optionText,
                  selectedAnswer === index && styles.optionTextSelected,
                ]}
              >
                {option}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <AppButton
          mode="contained"
          disabled={selectedAnswer === null}
          onPress={handleAnswer}
        >
          {isLastQuestion ? 'Завершити' : 'Далі'}
        </AppButton>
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
  questionCard: {
    margin: 16,
    padding: 24,
  },
  optionsContainer: {
    padding: 16,
    paddingTop: 0,
  },
  option: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  optionSelected: {
    borderColor: '#6200EE',
    backgroundColor: '#F3E5F5',
  },
  optionText: {
    color: '#2A2A2A',
  },
  optionTextSelected: {
    color: '#6200EE',
    fontWeight: 'bold',
  },
  footer: {
    padding: 16,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  resultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  resultScore: {
    color: '#4CAF50',
    fontWeight: 'bold',
    marginBottom: 16,
  },
  resultText: {
    color: '#2A2A2A',
    marginBottom: 32,
  },
  resultButton: {
    minWidth: 200,
  },
});
