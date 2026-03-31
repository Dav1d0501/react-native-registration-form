import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, ScrollView, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';

export default function App() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [password, setPassword] = useState('');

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
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>הרשמה למערכת</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={[
              styles.input,
              firstName.length > 0 ? (isFirstNameValid ? styles.validBorder : styles.invalidBorder) : null
            ]}
            placeholder="שם פרטי"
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
              lastName.length > 0 ? (isLastNameValid ? styles.validBorder : styles.invalidBorder) : null
            ]}
            placeholder="שם משפחה (אנגלית ומספרים)"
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
              email.length > 0 ? (isEmailValid ? styles.validBorder : styles.invalidBorder) : null
            ]}
            placeholder="אימייל"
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
              phone.length > 0 ? (isPhoneValid ? styles.validBorder : styles.invalidBorder) : null
            ]}
            placeholder="טלפון (10 ספרות)"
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
              dob.length > 0 ? (isDobValid ? styles.validBorder : styles.invalidBorder) : null
            ]}
            placeholder="תאריך לידה (DD/MM/YYYY)"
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
              password.length > 0 ? (isPasswordValid ? styles.validBorder : styles.invalidBorder) : null
            ]}
            placeholder="סיסמה"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true} 
          />
          {password.length > 0 && !isPasswordValid && (
            <Text style={styles.errorText}>הסיסמה חייבת לכלול לפחות 10 תווים, אות גדולה וספרה.</Text>
          )}
        </View>

        <TouchableOpacity
          style={[styles.button, isFormValid ? styles.buttonEnabled : styles.buttonDisabled]}
          disabled={!isFormValid} 
          onPress={handleRegister}
        >
          <Text style={styles.buttonText}>הרשמה</Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 40, 
  },
  scrollContainer: {
    padding: 20,
    justifyContent: 'center',
    flexGrow: 1, 
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    marginTop: 10,
    color: '#333',
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderWidth: 2,
    borderColor: '#ccc', 
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: '#fff',
    textAlign: 'right', 
  },
  validBorder: {
    borderColor: '#4CAF50', 
  },
  invalidBorder: {
    borderColor: '#F44336', 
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
  buttonEnabled: {
    backgroundColor: '#2196F3', 
  },
  buttonDisabled: {
    backgroundColor: '#B0BEC5', 
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});