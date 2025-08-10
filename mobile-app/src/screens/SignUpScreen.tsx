import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { TextInput, Button, RadioButton } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme';
import { useAuth } from '../context/AuthContext';

export default function SignUpScreen() {
  const navigation = useNavigation();
  const { signup } = useAuth();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'collector' as 'artist' | 'collector',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
      Alert.alert('خطأ', 'يرجى إدخال جميع البيانات المطلوبة');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Alert.alert('خطأ', 'كلمة المرور وتأكيد كلمة المرور غير متطابقتين');
      return;
    }

    if (formData.password.length < 6) {
      Alert.alert('خطأ', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    setLoading(true);
    try {
      await signup({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });
    } catch (error: any) {
      Alert.alert('خطأ في إنشاء الحساب', error.message || 'حدث خطأ أثناء إنشاء الحساب');
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardContainer}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <LinearGradient
            colors={[theme.colors.heritageTeal, theme.colors.digitalTurquoise]}
            style={styles.header}
          >
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            
            <View style={styles.logoContainer}>
              <View style={styles.logo}>
                <Text style={styles.logoText}>نقوة</Text>
              </View>
              <Text style={styles.tagline}>انضم إلى مجتمع الفن السعودي</Text>
            </View>
          </LinearGradient>

          {/* Form */}
          <View style={styles.formContainer}>
            <Text style={styles.title}>إنشاء حساب جديد</Text>
            <Text style={styles.subtitle}>
              أنشئ حسابك واكتشف عالم الفن السعودي
            </Text>

            <View style={styles.form}>
              {/* Name Fields */}
              <View style={styles.nameRow}>
                <TextInput
                  label="الاسم الأول"
                  value={formData.firstName}
                  onChangeText={(text) => updateFormData('firstName', text)}
                  mode="outlined"
                  style={[styles.input, styles.nameInput]}
                  theme={{ colors: { primary: theme.colors.heritageTeal } }}
                />
                <TextInput
                  label="الاسم الأخير"
                  value={formData.lastName}
                  onChangeText={(text) => updateFormData('lastName', text)}
                  mode="outlined"
                  style={[styles.input, styles.nameInput]}
                  theme={{ colors: { primary: theme.colors.heritageTeal } }}
                />
              </View>

              <TextInput
                label="البريد الإلكتروني"
                value={formData.email}
                onChangeText={(text) => updateFormData('email', text)}
                mode="outlined"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
                theme={{ colors: { primary: theme.colors.heritageTeal } }}
                right={<TextInput.Icon icon="email-outline" />}
              />

              <TextInput
                label="كلمة المرور"
                value={formData.password}
                onChangeText={(text) => updateFormData('password', text)}
                mode="outlined"
                secureTextEntry={!showPassword}
                style={styles.input}
                theme={{ colors: { primary: theme.colors.heritageTeal } }}
                right={
                  <TextInput.Icon
                    icon={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    onPress={() => setShowPassword(!showPassword)}
                  />
                }
              />

              <TextInput
                label="تأكيد كلمة المرور"
                value={formData.confirmPassword}
                onChangeText={(text) => updateFormData('confirmPassword', text)}
                mode="outlined"
                secureTextEntry={!showConfirmPassword}
                style={styles.input}
                theme={{ colors: { primary: theme.colors.heritageTeal } }}
                right={
                  <TextInput.Icon
                    icon={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  />
                }
              />

              {/* Role Selection */}
              <View style={styles.roleSection}>
                <Text style={styles.roleTitle}>اختر نوع حسابك</Text>
                
                <TouchableOpacity
                  style={[
                    styles.roleCard,
                    formData.role === 'artist' && styles.roleCardSelected
                  ]}
                  onPress={() => updateFormData('role', 'artist')}
                >
                  <RadioButton
                    value="artist"
                    status={formData.role === 'artist' ? 'checked' : 'unchecked'}
                    onPress={() => updateFormData('role', 'artist')}
                    color={theme.colors.heritageTeal}
                  />
                  <View style={styles.roleContent}>
                    <View style={[styles.roleIcon, { backgroundColor: theme.colors.desertClay + '20' }]}>
                      <Ionicons name="brush-outline" size={24} color={theme.colors.desertClay} />
                    </View>
                    <View style={styles.roleText}>
                      <Text style={styles.roleLabel}>فنان</Text>
                      <Text style={styles.roleDescription}>
                        عرض وبيع أعمالك الفنية، بناء معرض شخصي
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.roleCard,
                    formData.role === 'collector' && styles.roleCardSelected
                  ]}
                  onPress={() => updateFormData('role', 'collector')}
                >
                  <RadioButton
                    value="collector"
                    status={formData.role === 'collector' ? 'checked' : 'unchecked'}
                    onPress={() => updateFormData('role', 'collector')}
                    color={theme.colors.heritageTeal}
                  />
                  <View style={styles.roleContent}>
                    <View style={[styles.roleIcon, { backgroundColor: theme.colors.digitalTurquoise + '20' }]}>
                      <Ionicons name="heart-outline" size={24} color={theme.colors.digitalTurquoise} />
                    </View>
                    <View style={styles.roleText}>
                      <Text style={styles.roleLabel}>مجمع</Text>
                      <Text style={styles.roleDescription}>
                        اكتشف واشتري الأعمال الفنية، بناء مجموعة فنية
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>

              <Button
                mode="contained"
                onPress={handleSignUp}
                loading={loading}
                disabled={loading}
                style={styles.signUpButton}
                buttonColor={theme.colors.heritageTeal}
                contentStyle={styles.buttonContent}
              >
                إنشاء الحساب
              </Button>

              {/* Login Link */}
              <View style={styles.loginContainer}>
                <Text style={styles.loginText}>لديك حساب بالفعل؟ </Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login' as never)}>
                  <Text style={styles.loginLink}>تسجيل الدخول</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    paddingVertical: theme.spacing.xl,
    paddingHorizontal: theme.spacing.md,
    alignItems: 'center',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: theme.spacing.md,
    left: theme.spacing.md,
    zIndex: 1,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: theme.spacing.xl,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  logoText: {
    fontSize: 20,
    fontFamily: theme.fonts.bold.fontFamily,
    color: 'white',
  },
  tagline: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    fontFamily: theme.fonts.default.fontFamily,
    textAlign: 'center',
  },
  formContainer: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: theme.borderRadius.xl,
    borderTopRightRadius: theme.borderRadius.xl,
    marginTop: -theme.spacing.md,
    paddingTop: theme.spacing.xl,
    paddingHorizontal: theme.spacing.md,
  },
  title: {
    fontSize: 24,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.onSurface,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
  },
  form: {
    gap: theme.spacing.md,
  },
  nameRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  nameInput: {
    flex: 1,
  },
  input: {
    backgroundColor: 'white',
  },
  roleSection: {
    marginVertical: theme.spacing.md,
  },
  roleTitle: {
    fontSize: 18,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: theme.spacing.md,
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: theme.colors.outline,
    marginBottom: theme.spacing.sm,
  },
  roleCardSelected: {
    borderColor: theme.colors.heritageTeal,
    backgroundColor: theme.colors.heritageTeal + '10',
  },
  roleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: theme.spacing.sm,
  },
  roleIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  roleText: {
    flex: 1,
  },
  roleLabel: {
    fontSize: 16,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: 2,
  },
  roleDescription: {
    fontSize: 14,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
    lineHeight: 18,
  },
  signUpButton: {
    marginTop: theme.spacing.md,
  },
  buttonContent: {
    paddingVertical: theme.spacing.sm,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  loginText: {
    fontSize: 16,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
  },
  loginLink: {
    fontSize: 16,
    color: theme.colors.heritageTeal,
    fontFamily: theme.fonts.medium.fontFamily,
  },
});