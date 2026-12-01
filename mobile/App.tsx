import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function App() {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  function switchMode() {
    setIsRegister((previous) => !previous);
    setPassword('');
    setShowPassword(false);
    setError('');
    setMessage('');
  }

  function submit() {
    setError('');
    setMessage('');

    if (!/^[^\s@]+@lnu\.edu\.ua$/i.test(email.trim())) {
      setError('Введи адресу з точним доменом lnu.edu.ua.');
      return;
    }

    if (!password) {
      setError('Введи пароль.');
      return;
    }

    if (isRegister && password.length < 8) {
      setError('Пароль має містити щонайменше 8 символів.');
      return;
    }

    setMessage(
      isRegister
        ? 'Демонстрація: форму заповнено правильно. Сервер не підключений, акаунт не створено.'
        : 'Демонстрація: форму заповнено. Сервер не підключений, вхід не виконано.',
    );
  }

  function recoverPassword() {
    setError('');
    setMessage(
      'Відновлення пароля ще не підключене до сервера. Лист не надсилається.',
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="automatic"
      >
        <View style={styles.card}>
          <View style={styles.brand}>
            <View style={styles.brandIcon}>
              <Text style={styles.brandLetter}>L</Text>
            </View>

            <Text style={styles.brandText}>
              LNU <Text style={styles.accent}>Map</Text>
            </Text>

            <Text style={styles.brandSubtitle}>
              Твій університет під рукою
            </Text>
          </View>

          {isRegister && (
            <View style={styles.progressSection}>
              <Text style={styles.step}>Крок 1 із 3</Text>

              <View style={styles.progress}>
                <View
                  style={[styles.segment, styles.activeSegment]}
                />
                <View style={styles.segment} />
                <View style={styles.segment} />
              </View>
            </View>
          )}

          <Text style={styles.title}>
            {isRegister ? 'Створити акаунт' : 'З поверненням'}
          </Text>

          <Text style={styles.subtitle}>
            {isRegister
              ? 'Твій розклад і маршрути університетом.'
              : 'Увійди, щоб відкрити свій розклад.'}
          </Text>

          <Text style={styles.label}>
            Університетська пошта
          </Text>

          <TextInput
            style={styles.input}
            value={email}
            onChangeText={(value) => {
              setEmail(value);
              setError('');
              setMessage('');
            }}
            placeholder="name@lnu.edu.ua"
            placeholderTextColor="#96938E"
             keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            accessibilityLabel="Університетська пошта"
          />

          {isRegister && (
            <Text style={styles.hint}>
              Лише пошта з доменом lnu.edu.ua.
            </Text>
          )}

          <Text
            style={[styles.label, styles.passwordLabel]}
          >
            Пароль LNU Map
          </Text>

          <View style={styles.passwordRow}>
            <TextInput
              style={styles.passwordInput}
              value={password}
              onChangeText={(value) => {
                setPassword(value);
                setError('');
                setMessage('');
              }}
              placeholder={
                isRegister
                  ? 'Щонайменше 8 символів'
                  : 'Введи пароль'
              }
              placeholderTextColor="#96938E"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete={
                isRegister
                  ? 'new-password'
                  : 'current-password'
              }
              accessibilityLabel="Пароль LNU Map"
              returnKeyType="done"
              onSubmitEditing={submit}
            />

            <Pressable
              onPress={() =>
                setShowPassword((previous) => !previous)
              }
              style={styles.visibility}
              accessibilityRole="button"
              accessibilityLabel={
                showPassword
                  ? 'Сховати пароль'
                  : 'Показати пароль'
              }
            >
              <Text style={styles.visibilityText}>
                {showPassword ? 'Сховати' : 'Показати'}
              </Text>
            </Pressable>
          </View>

          {!isRegister && (
            <Pressable
              style={styles.forgot}
              accessibilityRole="button"
              onPress={recoverPassword}
            >
              <Text style={styles.link}>
                Забув пароль?
              </Text>
            </Pressable>
          )}

          {isRegister && (
            <View style={styles.notice}>
              <Text style={styles.noticeText}>
                Після створення акаунта потрібно буде
                підтвердити пошту й обрати групу.
              </Text>
            </View>
          )}

          {!!error && (
            <Text
              style={styles.error}
              accessibilityRole="alert"
              accessibilityLiveRegion="polite"
            >
              {error}
            </Text>
          )}

          {!!message && (
            <View
              style={styles.message}
              accessibilityLiveRegion="polite"
            >
              <Text style={styles.messageText}>
                {message}
              </Text>
            </View>
          )}

          <Pressable
            onPress={submit}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.primary,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.primaryText}>
              {isRegister ? 'Створити акаунт' : 'Увійти'}
            </Text>
          </Pressable>

          <View style={styles.switchRow}>
            <Text style={styles.switchText}>
              {isRegister
                ? 'Уже маєш акаунт?'
                : 'Ще немає акаунта?'}
            </Text>

            <Pressable
              onPress={switchMode}
              accessibilityRole="button"
              hitSlop={10}
            >
              <Text style={styles.link}>
                {isRegister
                  ? 'Увійти'
                  : 'Зареєструватися'}
              </Text>
            </Pressable>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Використовуй окремий пароль LNU Map,
              а не пароль від університетської пошти.
            </Text>

            <Text style={styles.demo}>
              Демонстраційний інтерфейс
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#F4F3F1',
  },
  scroll: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 32,
  },
  card: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingVertical: 30,
    borderWidth: 1,
    borderColor: '#E8E5E1',
  },
  brand: {
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 34,
  },
  brandIcon: {
    width: 52,
    height: 52,
    borderWidth: 2,
    borderColor: '#AD5738',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  brandLetter: {
    fontSize: 30,
    fontWeight: '700',
    color: '#AD5738',
  },
  brandText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#292825',
  },
  brandSubtitle: {
    marginTop: 8,
    fontSize: 14,
    color: '#79756F',
    textAlign: 'center',
  },
  accent: {
    color: '#AD5738',
  },
  progressSection: {
    marginBottom: 24,
  },
  step: {
    fontSize: 14,
    color: '#77736E',
    marginBottom: 10,
  },
  progress: {
    flexDirection: 'row',
    gap: 6,
  },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: 4,
    backgroundColor: '#EAE7E3',
  },
  activeSegment: {
    backgroundColor: '#AD5738',
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#292825',
  },
  subtitle: {
    marginTop: 10,
    marginBottom: 28,
    fontSize: 16,
    lineHeight: 24,
    color: '#79756F',
  },
  label: {
    marginBottom: 10,
    fontSize: 15,
    fontWeight: '600',
    color: '#34312D',
  },
  input: {
    minHeight: 54,
    borderWidth: 1,
    borderColor: '#E8E4DF',
    backgroundColor: '#F5F3F0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#292825',
  },
  hint: {
    marginTop: 8,
    fontSize: 14,
    color: '#858079',
    lineHeight: 20,
  },
  passwordLabel: {
    marginTop: 22,
  },
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8E4DF',
    backgroundColor: '#F5F3F0',
    borderRadius: 12,
  },
  passwordInput: {
    flex: 1,
    minWidth: 0,
    minHeight: 54,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#292825',
  },
  visibility: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  visibilityText: {
    fontSize: 14,
    color: '#79756F',
  },
  forgot: {
    alignSelf: 'flex-end',
    paddingVertical: 14,
  },
  link: {
    fontSize: 15,
    fontWeight: '600',
    color: '#AD5738',
  },
  notice: {
    padding: 14,
    marginTop: 20,
    borderRadius: 12,
    backgroundColor: '#FAF3EF',
    borderWidth: 1,
    borderColor: '#EEDCD1',
  },
  noticeText: {
    color: '#805C49',
    fontSize: 14,
    lineHeight: 21,
  },
  error: {
    marginTop: 16,
    fontSize: 14,
    lineHeight: 21,
    color: '#AD342B',
  },
  message: {
    marginTop: 16,
    padding: 14,
    backgroundColor: '#F5F3F0',
    borderRadius: 12,
  },
  messageText: {
    color: '#655E56',
    fontSize: 14,
    lineHeight: 21,
  },
  primary: {
    marginTop: 22,
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2D2D29',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  pressed: {
    opacity: 0.8,
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },
  switchRow: {
    marginTop: 24,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },
  switchText: {
    color: '#79756F',
    fontSize: 15,
  },
  footer: {
    marginTop: 30,
    paddingTop: 22,
    borderTopWidth: 1,
    borderTopColor: '#EEEAE5',
  },
  footerText: {
    color: '#89847E',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
  demo: {
    marginTop: 14,
    textAlign: 'center',
    fontSize: 12,
    color: '#A29C94',
  },
});