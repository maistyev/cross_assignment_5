import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { BottomTabNavigator } from "./BottomTabNavigator";
import { LessonScreen, QuizScreen } from "@/screens";
import { SCREENS } from "./screens.constants";

// ==========================================
// ТИПИ НАВІГАЦІЇ
// ==========================================

/**
 * Параметри для Root Stack Navigator
 * Main - головний екран з табами (без параметрів)
 * Lesson - екран уроку (приймає lessonId)
 * Quiz - екран квізу (приймає lessonId)
 */
export type RootStackParamList = {
  Main: undefined;
  Lesson: { lessonId: string };
  Quiz: { lessonId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// ==========================================
// ROOT NAVIGATOR (STACK NAVIGATOR)
// ==========================================

/**
 * Головний Stack Navigator додатку
 *
 * Містить:
 * - Main екран (BottomTabNavigator з 3 табами)
 * - Lesson екран (деталі уроку)
 * - Quiz екран (тестування знань)
 *
 */
export const RootNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        // Заголовки приховано за замовчуванням
        headerShown: false,
      }}
    >
      {/* ГОЛОВНИЙ ЕКРАН З ТАБАМИ */}
      <Stack.Screen
        name={SCREENS.MAIN}
        component={BottomTabNavigator}
      />

      {/* ЕКРАН УРОКУ (приймає lessonId параметр) */}
      <Stack.Screen
        name={SCREENS.LESSON}
        component={LessonScreen}
        options={{
          animation: "slide_from_right",
          headerShown: false,
        }}
      />

      {/* ЕКРАН КВІЗУ (приймає lessonId параметр) */}
      <Stack.Screen
        name={SCREENS.QUIZ}
        component={QuizScreen}
        options={{
          animation: "slide_from_right",
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};
