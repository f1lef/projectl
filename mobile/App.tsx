import React, { useState } from 'react';
import {
  Alert,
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

  function switchMode() {
    setIsRegister(!isRegister);
    setPassword('');
    setShowPassword(false);
    setError('');
  }

  function submit() {
    if (!/^[^\s@]+@lnu\.edu\.ua$/i.test(email.trim())) {
      setError('Введи адресу з доменом lnu.edu.ua.');
      return;
    }

    if (!password || (isRegister && password.length < 8)) {
      setError(
        isRegister
          ? 'Пароль має містити щонайменше 8 символів.'
          : 'Введи пароль.',
      );
      return;
    }

    setError('');
    Alert.alert(
      'Демонстраційна форма',
      'Сервер ще не підключено. Дані нікуди не надсилаються.',
    );
  }

  return (
    <KeyboardAvoidingView
      style={s.page}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={s.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={s.card}>
          <View style={s.brand}>
            <View style={s.brandIcon}>
              <Text style={s.brandLetter}>C</Text>
            </View>
            <Text style={s.brandText}>
              Lnu <Text style={s.accent}><map name=""></map></Text>
            </Text>
          </View>

          {isRegister && (
            <View style={s.progressSection}>
              <Text style={s.step}>Крок 1 із 3</Text>
              <View style={s.progress}>
                <View style={[s.segment, s.activeSegment]} />
                <View style={s.segment} />
                <View style={s.segment} />
              </View>
            </View>
          )}

          <Text style={s.title}>
            {isRegister ? 'Створити акаунт' : 'З поверненням'}
          </Text>

          <Text style={s.subtitle}>
            {isRegister
              ? 'Твій розклад і маршрути університетом.'
              : 'Увійди, щоб відкрити свій розклад.'}
          </Text>

          <Text style={s.label}>Університетська пошта</Text>
          <TextInput
            style={s.input}
            value={email}
            onChangeText={setEmail}
            placeholder="name@lnu.edu.ua"
            placeholderTextColor="#96938E"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            accessibilityLabel="Університетська пошта"
          />

          {isRegister && (
            <Text style={s.hint}>
              Лише пошта з доменом lnu.edu.ua.
            </Text>
          )}

          <Text style={[s.label, s.passwordLabel]}>
            Пароль Lnu
          </Text>

          <View style={s.passwordRow}>
            <TextInput
              style={s.passwordInput}
              value={password}
              onChangeText={setPassword}
              placeholder={
                isRegister ? 'Щонайменше 8 символів' : 'Введи пароль'
              }
              placeholderTextColor="#96938E"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete={
                isRegister ? 'new-password' : 'current-password'
              }
              accessibilityLabel="Пароль Lnu map"
              onSubmitEditing={submit}
            />

            <Pressable
              onPress={() => setShowPassword(!showPassword)}
              style={s.visibility}
              accessibilityRole="button"
            >
              <Text style={s.visibilityText}>
                {showPassword ? 'Сховати' : 'Показати'}
              </Text>
            </Pressable>
          </View>

          {!isRegister && (
            <Pressable
              style={s.forgot}
              accessibilityRole="button"
              onPress={() =>
                Alert.alert(
                  'Відновлення пароля',
                  'Надсилання листа ще не підключене до сервера.',
                )
              }
            >
              <Text style={s.link}>Забув пароль?</Text>
            </Pressable>
          )}

          {isRegister && (
            <View style={s.notice}>
              <Text style={s.noticeText}>
                Надішлемо посилання для підтвердження пошти.
                Групу обереш після підтвердження.
              </Text>
            </View>
          )}

          {!!error && (
            <Text style={s.error} accessibilityRole="alert">
              {error}
            </Text>
          )}

          <Pressable
            onPress={submit}
            accessibilityRole="button"
            style={({ pressed }) => [
              s.primary,
              pressed && s.pressed,
            ]}
          >
            <Text style={s.primaryText}>
              {isRegister ? 'Створити акаунт' : 'Увійти'}
            </Text>
          </Pressable>

          <View style={s.switchRow}>
            <Text style={s.switchText}>
              {isRegister
                ? 'Уже маєш акаунт?'
                : 'Ще немає акаунта?'}
            </Text>

            <Pressable
              onPress={switchMode}
              accessibilityRole="button"
              hitSlop={10}
            >
              <Text style={s.link}>
                {isRegister ? 'Увійти' : 'Зареєструватися'}
              </Text>
            </Pressable>
          </View>

          <View style={s.footer}>
            <Text style={s.footerText}>
              Використовуй окремий пароль Lnu <map name=""></map>,
              а не пароль від університетської пошти.
            </Text>
            <Text style={s.demo}>Демонстраційний інтерфейс</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F4F3F1' },
  scroll: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: '#E8E5E1',
  },
  brand: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 36,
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
    fontSize: 32,
    fontWeight: '700',
    color: '#AD5738',
  },
  brandText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#292825',
  },
  accent: { color: '#AD5738' },
  progressSection: { marginBottom: 24 },
  step: { fontSize: 13, color: '#77736E', marginBottom: 10 },
  progress: { flexDirection: 'row', gap: 6 },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: 4,
    backgroundColor: '#EAE7E3',
  },
  activeSegment: { backgroundColor: '#AD5738' },
  title: { fontSize: 30, fontWeight: '700', color: '#292825' },
  subtitle: {
    marginTop: 10,
    marginBottom: 30,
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
    fontSize: 13,
    color: '#858079',
    lineHeight: 19,
  },
  passwordLabel: { marginTop: 22 },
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
  visibilityText: { fontSize: 13, color: '#79756F' },
  forgot: { alignSelf: 'flex-end', paddingVertical: 14 },
  link: { fontSize: 15, fontWeight: '600', color: '#AD5738' },
  notice: {
    padding: 14,
    marginTop: 20,
    borderRadius: 12,
    backgroundColor: '#FAF3EF',
    borderWidth: 1,
    borderColor: '#EEDCD1',
  },
  noticeText: { color: '#805C49', fontSize: 14, lineHeight: 21 },
  error: { marginTop: 16, fontSize: 14, color: '#AD342B' },
  primary: {
    marginTop: 22,
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2D2D29',
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  pressed: { opacity: 0.8 },
  primaryText: { color: '#FFFFFF', fontSize: 17, fontWeight: '600' },
  switchRow: {
    marginTop: 24,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 7,
  },
  switchText: { color: '#79756F', fontSize: 15 },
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