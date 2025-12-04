# 🌿 جمعية النهضة — موقع تعليمي قرآني  
**موقع إلكتروني شامل لجمعية النهضة، متخصص في دروس القرآن، السيرة، التجويد، العقيدة، واللغة العربية.**  
يقدم الموقع برنامجًا أسبوعيًا للدروس، قسمًا للتعريف بالجمعية، رُكنًا للتواصل، بالإضافة إلى ميزات تفاعلية مثل إضافة الدروس إلى التقويم وتحديث تلقائي لدرس الليلة.

---

## 📌 محتوى الموقع

### 🔹 **الرئيسية (Home)**
- هيرو (Hero) فاخر مستوحى من المخطوطات الإسلامية.
- درس الليلة مع تحديث تلقائي حسب اليوم (JavaScript Auto).
- روابط سريعة: الجدول، الدروس، التبرع، التطوع.
- تصميم 3D + Hover effects.

### 🔹 **البرنامج الأسبوعي (schedule.html)**
- جدول كامل للدروس من الإثنين إلى الأحد.
- صور المدرسين.
- بطاقات مزخرفة مستوحاة من الفن العباسي.
- زر "أضف إلى التقويم" يعمل تلقائيًا لاستخراج ملف ICS.

### 🔹 **من نحن (about.html / who-us.html)**
- نبذة عن تاريخ الجمعية.
- Timeline من 2009 إلى 2015 وما بعدها.
- قسم القيم والرؤية.
- بطاقات فريق العمل (placeholders قابلة للتعديل).

### 🔹 **التواصل (contact.html)**
- نموذج تواصل كامل يدعم Mailto.
- معلومات الاتصال.
- خريطة Google Maps مدمجة.
- تصميم ذهبي–أخضر فخم.

---

## 🌙 الميزات التقنية (Features)

### ✔ **Responsive Design**
تم بناء التصميم mobile-first ليتناسب مع جميع الشاشات.

### ✔ **Auto Lesson System**
يبين درس الليلة تلقائيًا حسب اليوم عبر JavaScript.

### ✔ **Dynamic Calendar Event (ICS Generator)**
زر “أضف إلى التقويم” ينشئ حدثًا أسبوعيًا تلقائيًا (Recurring Event)  
بدون تخزين ملفات على الخادم (Blob → Download).

### ✔ **Animated Navigation**
Navbar يدعم الفتح/الغلق مع تحريك Hamburger.

### ✔ **Fade-In Animations on Scroll**
تجربة تصفح سلسة ومريحة.

### ✔ **SEO-Ready**
- meta tags جاهزة  
- og:image  
- description  
- sitemap و robots.txt

---

## 📂 هيكلة المشروع (Project Structure)

Annahda/
│
├── Home.html
├── schedule.html
├── about.html
├── contact.html
│
├── styles.css
├── script.js
│
├── assets/
│ ├── logo.png
│ ├── icons/
│ ├── patterns/
│ ├── photos/
│
├── sitemap.xml
└── robots.txt

yaml
Copy code

---

## 🛠️ التقنيات المستخدمة (Tech Stack)

- **HTML5**
- **CSS3** (custom modern Islamic design)
- **JavaScript Vanilla**
- **Google Fonts: Amiri + Noto Naskh Arabic**
- **SVG Islamic patterns**
- **GitHub Pages** للاستضافة

---

## 🏗️ الإعداد (Installation)

Clone المشروع:

```bash
git clone https://github.com/yadsashel/Annahda.git
افتح المشروع:

bash
Copy code
cd Annahda
افتح الصفحة الرئيسية في المتصفح:

Copy code
Home.html
🚀 النشر على GitHub Pages
من GitHub:
Settings → Pages → Branch: main → /root

ثم افتح الموقع عبر:

arduino
Copy code
https://yadsashel.github.io/Annahda/
📧 التواصل
لأي استفسار حول المشروع:

Email: mohammedsalhi@gmail.com
Website: جمعية النهضة

❤️ شكر خاص
تم تطوير هذا المشروع بعناية ليعكس جمال التراث الإسلامي وروح التعليم القرآني.
نسأل الله التوفيق والسداد.

🕌 "وَقُلْ رَبِّ زِدْنِي عِلْمًا"
yaml
Copy code