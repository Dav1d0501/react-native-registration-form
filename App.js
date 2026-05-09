import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, TextInput, ScrollView, TouchableOpacity, 
  Alert, KeyboardAvoidingView, Platform, useColorScheme, useWindowDimensions 
} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [password, setPassword] = useState('');

  const colorScheme = useColorScheme();
  const { width, height } = useWindowDimensions();
  
  const isDark = colorScheme === 'dark';
  const isLandscape = width > height;

  const theme = {
    background: isDark ? '#000000' : '#f5f5f5',
    surface: isDark ? '#1A1A1A' : '#ffffff',
    text: isDark ? '#FFFFFF' : '#333333',
    placeholder: isDark ? '#888888' : '#999999',
    border: isDark ? '#333333' : '#ccc',
    buttonEnabled: isDark ? '#FFFFFF' : '#2196F3',
    buttonText: isDark ? '#000000' : '#ffffff',
    buttonDisabled: isDark ? '#333333' : '#B0BEC5',
    validBorder: '#4CAF50',
    invalidBorder: '#F44336',
  };

  const checkAgeValid = (dateString) => {
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) return false;
    const [day, month, year] = dateString.split('/');
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age >= 21;
  };

  const isFirstNameValid = firstName.length >= 2;
  const isLastNameValid = /^[A-Za-z0-9]+$/.test(lastName);
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPhoneValid = /^\d{10}$/.test(phone);
  const isDobValid = checkAgeValid(dob);
  const isPasswordValid = password.length >= 10 && /[A-Z]/.test(password) && /\d/.test(password);

  const isFormValid = 
    firstName.length > 0 && isFirstNameValid &&
    lastName.length > 0 && isLastNameValid &&
    email.length > 0 && isEmailValid &&
    phone.length > 0 && isPhoneValid &&
    dob.length > 0 && isDobValid &&
    password.length > 0 && isPasswordValid;

  const handleRegister = () => {
    Alert.alert("הצלחה!", "כל הנתונים תקינים, ההרשמה בוצעה.");
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
        {}
        <KeyboardAvoidingView 
          key={isLandscape ? 'landscape' : 'portrait'}
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View style={[styles.innerContainer, { flexDirection: isLandscape ? 'row' : 'column' }]}>
            
            <View style={[styles.header, isLandscape && styles.headerLandscape]}>
              <Text style={[styles.logoText, { color: theme.text }]}>david</Text>
              <Text style={[styles.title, { color: theme.text }]}>הרשמה למערכת</Text>
            </View>

            <ScrollView 
              style={styles.scrollView}
              contentContainerStyle={styles.scrollContainer} 
              keyboardShouldPersistTaps="handled"
            >
              <View style={styles.inputContainer}>
                <TextInput
                  style={[
                    styles.input,
                    { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border },
                    firstName.length > 0 ? (isFirstNameValid ? {borderColor: theme.validBorder} : {borderColor: theme.invalidBorder}) : null
                  ]}
                  placeholder="שם פרטי"
                  placeholderTextColor={theme.placeholder}
                  value={firstName}
                  onChangeText={setFirstName}
                />
                {firstName.length > 0 && !isFirstNameValid && (
                  <Text style={styles.errorText}>שם פרטי חייב להכיל לפחות 2 תווים.</Text>
                )}
              </View>

              <View style={styles.inputContainer}>
                <TextInput
                  style={[
                    styles.input,
                    { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border },
                    lastName.length > 0 ? (isLastNameValid ? {borderColor: theme.validBorder} : {borderColor: theme.invalidBorder}) : null
                  ]}
                  placeholder="שם משפחה (אנגלית ומספרים)"
                  placeholderTextColor={theme.placeholder}
                  value={lastName}
                  onChangeText={setLastName}
                />
                {lastName.length > 0 && !isLastNameValid && (
                  <Text style={styles.errorText}>שם משפחה יכול להכיל רק אותיות באנגלית ומספרים.</Text>
                )}
              </View>

              <View style={styles.inputContainer}>
                <TextInput
                  style={[
                    styles.input,
                    { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border },
                    email.length > 0 ? (isEmailValid ? {borderColor: theme.validBorder} : {borderColor: theme.invalidBorder}) : null
                  ]}
                  placeholder="אימייל"
                  placeholderTextColor={theme.placeholder}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                {email.length > 0 && !isEmailValid && (
                  <Text style={styles.errorText}>יש להזין כתובת אימייל תקינה.</Text>
                )}
              </View>

              <View style={styles.inputContainer}>
                <TextInput
                  style={[
                    styles.input,
                    { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border },
                    phone.length > 0 ? (isPhoneValid ? {borderColor: theme.validBorder} : {borderColor: theme.invalidBorder}) : null
                  ]}
                  placeholder="טלפון (10 ספרות)"
                  placeholderTextColor={theme.placeholder}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="numeric"
                  maxLength={10}
                />
                {phone.length > 0 && !isPhoneValid && (
                  <Text style={styles.errorText}>מספר הטלפון חייב להכיל 10 ספרות בדיוק.</Text>
                )}
              </View>

              <View style={styles.inputContainer}>
                <TextInput
                  style={[
                    styles.input,
                    { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border },
                    dob.length > 0 ? (isDobValid ? {borderColor: theme.validBorder} : {borderColor: theme.invalidBorder}) : null
                  ]}
                  placeholder="תאריך לידה (DD/MM/YYYY)"
                  placeholderTextColor={theme.placeholder}
                  value={dob}
                  onChangeText={setDob}
                  keyboardType="numbers-and-punctuation"
                  maxLength={10}
                />
                {dob.length > 0 && !isDobValid && (
                  <Text style={styles.errorText}>יש להזין תאריך בפורמט DD/MM/YYYY ומעל גיל 21.</Text>
                )}
              </View>

              <View style={styles.inputContainer}>
                <TextInput
                  style={[
                    styles.input,
                    { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border },
                    password.length > 0 ? (isPasswordValid ? {borderColor: theme.validBorder} : {borderColor: theme.invalidBorder}) : null
                  ]}
                  placeholder="סיסמה"
                  placeholderTextColor={theme.placeholder}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={true} 
                />
                {password.length > 0 && !isPasswordValid && (
                  <Text style={styles.errorText}>הסיסמה חייבת לכלול לפחות 10 תווים, אות גדולה וספרה.</Text>
                )}
              </View>

              <TouchableOpacity
                style={[
                  styles.button, 
                  { backgroundColor: isFormValid ? theme.buttonEnabled : theme.buttonDisabled }
                ]}
                disabled={!isFormValid} 
                onPress={handleRegister}
              >
                <Text style={[styles.buttonText, { color: theme.buttonText }]}>הרשמה</Text>
              </TouchableOpacity>

            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    width: '100%',
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
    paddingBottom: 10,
  },
  headerLandscape: {
    flex: 0.5, 
    paddingTop: 0,
  },
  scrollView: {
    flex: 1,
    width: '100%',
  },
  logoText: {
    fontSize: 18,
    fontWeight: '300',
    letterSpacing: 2,
    marginBottom: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  scrollContainer: {
    padding: 20,
    flexGrow: 1,
    justifyContent: 'center',
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderWidth: 2,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    textAlign: 'right', 
  },
  errorText: {
    color: '#F44336',
    fontSize: 13,
    marginTop: 5,
    textAlign: 'right',
  },
  button: {
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});