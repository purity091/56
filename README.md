# استوديو المستثمر المبدع | Investor Creative Studio

منصة إنشاء شرائح محتوى احترافية للمستثمرين باستخدام الذكاء الاصطناعي.

## 🚀 الرفع على Vercel

### الطريقة 1: الربط المباشر مع GitHub (موصى به)

1. **ارفع المشروع على GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

2. **اربط المشروع مع Vercel:**
   - اذهب إلى [vercel.com](https://vercel.com)
   - سجل الدخول بحسابك
   - اضغط على **"Add New Project"**
   - اختر **"Import Git Repository"**
   - اختر المستودع الذي رفعته
   - اضغط **"Import"**

3. **أضف متغيرات البيئة:**
   - في صفحة المشروع، اذهب إلى **Settings** > **Environment Variables**
   - أضف متغير جديد:
     - **Name:** `GEMINI_API_KEY`
     - **Value:** مفتاح API الخاص بك من Google Gemini
   - اضغط **Save**

4. **أعد نشر المشروع:**
   - اذهب إلى **Deployments**
   - اضغط على **Redeploy** على آخر نشر

### الطريقة 2: الرفع باستخدام Vercel CLI

1. **ثبّت Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **سجل الدخول:**
   ```bash
   vercel login
   ```

3. **ارفع المشروع:**
   ```bash
   vercel
   ```

4. **أضف متغيرات البيئة:**
   ```bash
   vercel env add GEMINI_API_KEY production
   vercel env add GEMINI_API_KEY preview
   vercel env add GEMINI_API_KEY development
   ```

5. **انشر مرة أخرى:**
   ```bash
   vercel --prod
   ```

## 📝 ملاحظات مهمة

### متغيرات البيئة المطلوبة

| المتغير | الوصف | المصدر |
|---------|-------|--------|
| `GEMINI_API_KEY` | مفتاح API لـ Google Gemini | [Google AI Studio](https://aistudio.google.com/app/apikey) |

### الحصول على API Key

1. اذهب إلى [Google AI Studio](https://aistudio.google.com/app/apikey)
2. سجل الدخول بحساب Google
3. اضغط على **"Create API Key"**
4. انسخ المفتاح وأضفه في Vercel

## 🛠️ التطوير المحلي

1. **ثبّت الاعتماديات:**
   ```bash
   npm install
   ```

2. **أنشئ ملف `.env`:**
   ```bash
   cp .env.example .env
   ```

3. **أضف مفتاح API في `.env`:**
   ```
   GEMINI_API_KEY=your-actual-api-key-here
   ```

4. **شغّل خادم التطوير:**
   ```bash
   npm run dev
   ```

5. **افتح المتصفح:**
   ```
   http://localhost:3000
   ```

## 🎨 الميزات

### اختيار الشعارات
- 4 شعارات جاهزة في مجلد `logooo/`
- يمكن اختيار شعار واحد فقط لكل شريحة
- زر لإزالة الشعار تماماً
- الشعار يظهر في أعلى يمين الشريحة بشكل تلقائي

### الثيمات المتاحة
- **الذهبي الفاخر** - ثيم كلاسيكي فاخر باللون الذهبي
- **الأخضر الاستثماري** - ثيم احترافي باللون الأخضر
- **الأزرق العميق** - ثيم عصري باللون الأزرق
- **الأرجواني الملكي** - ثيم فخم باللون الأرجواني
- **غروب الأداء** ⭐ جديد - ثيم رائع بألوان الغروب البرتقالية
- **البلاتينيوم** ⭐ جديد - ثيم احترافي باللون الفضي

### Footer السفلي
- شريط سفلي بارتفاع 5px
- يعرض "al_investor.com" على اليسار
- يعرض "منصة المستثمر" على اليمين
- تصميم أنيق مع تدرج لوني جميل

## 📦 الأوامر المتاحة

| الأمر | الوصف |
|-------|-------|
| `npm run dev` | تشغيل خادم التطوير |
| `npm run build` | بناء المشروع للإنتاج |
| `npm run preview` | معاينة النسخة الإنتاجية |

## 🏗️ البنية التقنية

- **Framework:** React 19
- **Build Tool:** Vite 6
- **Language:** TypeScript
- **Styling:** Custom CSS (index.css)
- **AI:** Google Gemini API
- **Deployment:** Vercel

## 📁 هيكل المشروع

```
├── App.tsx              # مكون التطبيق الرئيسي
├── index.tsx            # نقطة الدخول
├── index.html           # ملف HTML الرئيسي
├── index.css            # ملفات CSS المخصصة
├── types.ts             # تعريفات TypeScript
├── vite.config.ts       # إعدادات Vite
├── package.json         # اعتماديات المشروع
├── vercel.json          # إعدادات Vercel
├── .env.example         # مثال لمتغيرات البيئة
├── README.md            # دليل المشروع
├── .gitignore           # ملفات Git المستبعدة
└── services/
    └── geminiService.ts # خدمة التكامل مع Gemini API
└── logooo/              # مجلد الشعارات
    ├── logo-1.png
    ├── logo-2.png
    ├── logo-3.png
    └── logo-4.png
```

## 🔗 روابط مفيدة

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Documentation](https://vitejs.dev/guide/)
- [React Documentation](https://react.dev/)
- [Google Gemini API](https://ai.google.dev/)

---

**تم التطوير بواسطة:** استوديو المستثمر المبدع  
**الإصدار:** 5.1
