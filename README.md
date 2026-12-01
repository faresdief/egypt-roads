# طرق مصر | Egypt Roads

قيادة حرة على طرقات القاهرة الحقيقية بالليل — لعبة متصفح ثلاثية الأبعاد (Three.js) من غير سباقات ومن غير تحميل: افتح اللينك وسوق.

**اللعب:** https://faresdief.github.io/egypt-roads/

- **خريطة حقيقية**: الطرق مبنية من بيانات OpenStreetMap الحقيقية — من الزمالك على كوبري 6 أكتوبر لوسط البلد، وطريق الهرم لحد الأهرامات. بيانات الخريطة © OpenStreetMap contributors (ODbL).
- **قيادة حرة بس**: مفيش سباقات ولا مؤقت — روّق وسوق في القاهرة بالليل.
- **عربيات مصرية**: فيرنا وتاكسي وميكروباص وغيرهم، بفلوس بتكسبها من القيادة.
- **بيشتغل على الموبايلات الضعيفة**: مقياس جودة تلقائي (دقة العرض والظلال) بيظبط نفسه حسب جهازك وعدد الإطارات الفعلي.
- **PWA**: ضيفه على الشاشة الرئيسية واشتغل أوفلاين.

## How it was built and tested (English)

Egypt Roads is a browser-based 3D driving game with Egypt-inspired cities (Cairo, Alexandria, Suez, Port Said), taxi jobs and touch controls. It is built with Three.js and plain JavaScript, with a service worker for offline play. It was built with AI-assisted development and checked with automated tests rather than by eye:

- A headless browser test suite runs against the built page.
- A test bot drives every street of the new cities and fails if the car gets stuck.
- An automatic quality scaler adapts resolution and shadows to the measured frame rate, so it runs on weak phones.
- `build.py` regenerates `index.html` from the source files.

Latest addition: Port Said, with its street grid, corniche, lighthouse, Suez Canal Authority building and harbour. An earlier prototype used OpenStreetMap road data for Cairo; the real-map mode is no longer part of the game.

## التحكم

| | |
|---|---|
| بنزين / فرامل | `W` `S` أو الأسهم (أو أزرار اللمس) |
| توجيه | `A` `D` أو الأسهم |
| فرامل يد | مسافة |
| ناقل يدوي | `E` / `Q` |
| كاميرا / نور | `C` / `L` |
| إعادة للطريق / إيقاف | `T` / `P` |

## التطوير

```bash
python3 build.py          # أعد بناء index.html من ملفات المصدر
python3 build.py --check  # تأكد إن الملف متزامن
node /path/to/e2e/v48.mjs # اختبارات headless
```

`index.html` هو الصفحة الكاملة اللي بتتقدم على GitHub Pages؛ محتواه (CSS + JS) مولّد من الملفات المصدر — متعدّلوش إيدك، عدّل المصدر وشغّل `build.py`.

الملفات: `physics.js` فيزيكا العربية، `carbody.js`/`carspecs.js` جسم ومواصفات العربيات، `world.js` العالم والإضاءة، `fx.js` مؤثرات، `textures.js` خامات مشتركة، `realmap.js` + `realmap-data.json` خريطة القاهرة الحقيقية، `engine.js` محرك اللعبة والقائمة (نسخة مخصوصة للقيادة الحرة بس)، `quality.js` مقياس الجودة التلقائي.

أدوات مجانية بس: Three.js (CDN)، OpenStreetMap، GitHub Pages.

## التحكم في الكاميرا (وضع التجول)

- اسحب على الشاشة (لمس أو ماوس) عشان تلف حوالين العربية. الكاميرا بترجع ورا العربية لوحدها بعد ثانية.
- لمسة مزدوجة: رجوع سريع ورا العربية.
- عجلة الماوس أو قرصة بإصبعين: تقريب وتبعيد.
- زرار V (كمبيوتر): يرجّع الكاميرا والتقريب للوضع العادي.
- زرار C: تبديل زاوية الكاميرا.

## الترخيص

MIT — بيانات الخريطة © OpenStreetMap contributors، متاحة تحت ODbL.
