import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import {
  HomeScreen,
  LearnScreen,
  ProfileScreen,
} from "@/screens";
import { SCREENS } from "./screens.constants";

// ==========================================
// ТИПИ НАВІГАЦІЇ
// ==========================================

/**
 * Параметри для Bottom Tab Navigator
 * Всі екрани без параметрів
 */
export type BottomTabParamList = {
  Home: undefined;
  Learn: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

// ==========================================
// BOTTOM TAB NAVIGATOR
// ==========================================

/**
 * Bottom Tab Navigator з 3 вкладками
 *
 * Таби:
 * 1. Home (Головна) - баланс та останні транзакції
 * 2. Learn (Навчання) - список уроків
 * 3. Profile (Профіль) - досягнення та статистика
 *
 */
export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "#6200EE",

        tabBarInactiveTintColor: "#999",

        tabBarStyle: {
          backgroundColor: "#FFF",        
          borderTopWidth: 1,              
          borderTopColor: "#E0E0E0",      
          height: 60,                     
          paddingBottom: 8,               
          paddingTop: 8,                  
        },

        tabBarLabelStyle: {
          fontSize: 12,                   
          fontWeight: "600",              
        },

        // Приховати заголовки на всіх екранах 
        headerShown: false,
      }}
    >
      {/* ТАБ 1: ГОЛОВНА */}
      <Tab.Screen
        name={SCREENS.HOME}
        component={HomeScreen}
        options={{
          tabBarLabel: "Головна",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      {/* ТАБ 2: НАВЧАННЯ */}
      <Tab.Screen
        name={SCREENS.LEARN}
        component={LearnScreen}
        options={{
          tabBarLabel: "Навчання",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book" size={size} color={color} />
          ),
        }}
      />

      {/* ТАБ 3: ПРОФІЛЬ */}
      <Tab.Screen
        name={SCREENS.PROFILE}
        component={ProfileScreen}
        options={{
          tabBarLabel: "Профіль",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
