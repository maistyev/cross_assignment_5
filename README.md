# Застосунок фінансової грамотності

## 📱 Скріншоти

<div style="display: flex; gap: 10px; flex-wrap: wrap;">
  <img src="screenshots/photo_1_2026-01-04_16-23-13.jpg" width="200" alt="Головний екран">
  <img src="screenshots/photo_2_2026-01-04_16-23-13.jpg" width="200" alt="Екран навчання">
  <img src="screenshots/photo_3_2026-01-04_16-23-13.jpg" width="200" alt="Екран профілю">
  <img src="screenshots/photo_4_2026-01-04_16-23-13.jpg" width="200" alt="Вибір валюти">
  <img src="screenshots/photo_5_2026-01-04_16-23-13.jpg" width="200" alt="Конвертація валют">
</div>

## 🌍 API Інтеграція

### Exchange Rates API

Застосунок інтегровано з [Exchange Rate API](https://api.exchangerate-api.com/) для отримання актуальних курсів валют.

**Підтримувані валюти:**
- 🇺🇦 UAH - Українська гривня
- 🇺🇸 USD - Долар США
- 🇪🇺 EUR - Євро
- 🇬🇧 GBP - Британський фунт
- 🇵🇱 PLN - Польський злотий

**Функціональність:**
- Автоматичне завантаження курсів при запуску
- Кешування даних на 24 години
- Offline режим з fallback до кешу
- Pull-to-refresh для оновлення курсів
- Збереження вибраної валюти між сесіями

## 🏗️ Архітектура

### Структура проекту

```
src/
├── components/         # UI компоненти
│   ├── features/      # Функціональні компоненти
│   │   ├── CurrencySelector.tsx    # FlatList вибору валют
│   │   ├── LoadingSpinner.tsx      # Індикатор завантаження
│   │   ├── ErrorMessage.tsx        # Обробка помилок
│   │   └── ...
│   └── ui/            # Базові UI компоненти
├── constants/         # Константи та утиліти
│   ├── currencies.ts  # Валюти та форматування
│   └── ...
├── hooks/             # Custom React hooks
│   ├── useExchangeRates.ts        # Завантаження курсів
│   └── useCurrencyConverter.ts    # Конвертація валют
├── navigation/        # React Navigation
├── screens/           # Екрани застосунку
│   ├── HomeScreen.tsx      # Головний екран з балансом
│   ├── ProfileScreen.tsx   # Налаштування валюти
│   └── ...
├── services/          # API сервіси
│   ├── api.ts                    # Базовий HTTP клієнт
│   └── exchangeRatesService.ts   # Exchange Rates API
└── types/             # TypeScript типи
    └── api.ts         # API інтерфейси
```

## 🔧 Технології

- **React Native** - Фреймворк для розробки
- **TypeScript** - Type safety
- **React Navigation** - Навігація
- **React Native Paper** - Material Design 3 компоненти
- **AsyncStorage** - Локальне збереження даних
- **Expo** - Інструменти розробки

## 📚 Використання API

### Базовий HTTP клієнт

```typescript
// src/services/api.ts
export const API_BASE_URL = 'https://api.exchangerate-api.com/v4';

export async function fetchAPI<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  
  if (!response.ok) {
    throw new Error(`HTTP помилка: ${response.status}`);
  }
  
  return response.json();
}
```

### Сервіс курсів валют

```typescript
// src/services/exchangeRatesService.ts
export async function fetchExchangeRates(
  baseCurrency: string = 'UAH'
): Promise<ExchangeRatesResponse> {
  const url = `${API_BASE_URL}/latest/${baseCurrency}`;
  const data = await fetchAPI<ExchangeRatesResponse>(url);
  
  // Кешуємо результат
  await cacheRates(data);
  
  return data;
}

export function convertCurrency(
  amount: number,
  from: string,
  to: string,
  rates: ExchangeRatesResponse
): number {
  if (from === to) return amount;
  return amount * rates.rates[to];
}
```

### Custom Hooks

```typescript
// src/hooks/useExchangeRates.ts
export function useExchangeRates(baseCurrency = 'UAH') {
  const [data, setData] = useState<ExchangeRatesResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<APIError | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const rates = await fetchExchangeRates(baseCurrency);
      setData(rates);
    } catch (err) {
      setError(err as APIError);
    } finally {
      setLoading(false);
    }
  }, [baseCurrency]);

  useEffect(() => { refresh(); }, [refresh]);

  return { data, loading, error, refresh };
}
```

## 🔐 Кешування та Offline

### AsyncStorage ключі

```typescript
const CACHE_KEY = '@exchange_rates_cache';           // Курси валют
const SELECTED_CURRENCY_KEY = '@selected_currency';  // Вибрана валюта
```

### Час життя кешу

```typescript
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 години
```

Курси валют оновлюються раз на добу, тому кеш зберігається 24 години для економії запитів та забезпечення offline роботи.


