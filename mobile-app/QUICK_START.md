# 🇸🇦 نقوة NUQWA - Mobile App Quick Start

## إعداد Expo للهاتف المحمول

### الطريقة الأولى: الإعداد التلقائي (مستحسن)

```bash
cd mobile-app
./setup-expo.sh
```

هذا سيقوم بـ:
- تنظيف جميع الملفات القديمة
- تثبيت جميع المكتبات المطلوبة
- بدء خادم Expo

### الطريقة الثانية: الإعداد اليدوي

```bash
cd mobile-app
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npx expo start
```

### الطريقة الثالثة: التطبيق المباشر (بدون Expo)

افتح في المتصفح: `mobile-app/mobile-web-app.html`

## اختبار التطبيق

### بيانات الدخول:
- البريد: majed@nuqwatech.com
- كلمة المرور: 123456

### الميزات المتاحة:
- ✅ تسجيل الدخول والخروج
- ✅ تصفح 50+ عملاً فنياً سعودي أصيل
- ✅ استكشاف التراث السعودي
- ✅ البحث والتصفية
- ✅ الملف الشخصي
- ✅ دعم اللغة العربية والاتجاه RTL

## استكشاف الأخطاء

### إذا لم يعمل Expo:
1. تأكد من تثبيت Node.js 18+
2. شغل: `npm install -g @expo/cli`
3. جرب: `expo start --tunnel`

### للاتصال بالهاتف:
1. حمل تطبيق Expo Go من App Store/Google Play
2. امسح QR Code الذي يظهر في Terminal
3. أو استخدم الرابط المعروض

### لاختبار فوري:
افتح `mobile-web-app.html` في أي متصفح للحصول على تجربة مثل التطبيق المحمول.

---

التطبيق متصل بـ NUQWA backend الخاص بك على localhost:5000 ويعرض البيانات الحقيقية.