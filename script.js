
const translations = {
  ar: {
    brand: "ELBANNA CALC",
    protocol: "بروتوكول البنا",
    home: "الرئيسية",
    lab: "المعمل يا بطل",
    method: "إزاي بنحسبها",
    start: "يلا أحسب!",
    back: "إرجع ورا يا كابتن",
    heroTitle: "حاسبة سعرات البنا",
    heroSub: "للجامدين بس",
    heroDesc: "مفيش هبد هنا.. نظام البنا بيحلل حرق جسمك بالظبط وبأحدث الأبحاث العلمية.. صممناه للمحترفين بلمسة مصرية عبقرية.. يلا بينا.",
    enterLab: "يلا خش جرب",
    securitySystem: "أمان في أمان",
    encryption: "بياناتك متشفرة ومحدش هيعرفها",
    calcTitle: "بنعالج بياناتك يا نجم",
    calcSub: "نظام البنا شغال بيظبطلك بروتوكولك دلوقتي",
    weight: "وزنك كام؟ (كجم)",
    height: "طولك كام؟ (سم)",
    age: "عندك كام سنة؟",
    gender: "نوعك إيه؟",
    male: "ذكر",
    female: "أنثى",
    activity: "بتتحرك قد إيه؟",
    goal: "عايز توصل لإيه؟",
    generate: "طلعلي البروتوكول يلا",
    engine: "محرك البنا الأصلي",
    verified: "بروتوكول متراجع وصح الصح",
    calories: "سعراتك اللي محتاجها في اليوم",
    bmr: "حرق جسمك وأنت مريح (BMR)",
    bmi: "مؤشر كتلتك (BMI)",
    water: "اشرب مية قد إيه؟",
    macros: "تقسيمة أكلك (الماكروز)",
    protein: "بروتين للبناء",
    carbs: "كارب للطاقة",
    fat: "دهون صحية",
    footerNote: "تعمل وتطوير أحمد البنا - بتاع السايبر سيكيورتي",
    dir: "rtl",
    activityOptions: {
      1.2: "خامل (لا يوجد رياضة)",
      1.375: "نشاط خفيف (1-3 أيام)",
      1.55: "نشاط متوسط (3-5 أيام)",
      1.725: "نشاط كثيف (6-7 أيام)",
      1.9: "نشاط استثنائي (عمل شاق ورياضة)"
    },
    goalOptions: {
      weight_loss: "خسارة دهون",
      maintenance: "ثبات وزن",
      weight_gain: "ضخامة عضلية"
    },
    bmiStatusDict: {
      underweight: "نقص وزن",
      normal: "وزن مثالي",
      overweight: "زيادة وزن",
      obese: "سمنة"
    },
    proteinDesc: "بروتوكول البناء والاستشفاء. ضروري لحماية الكتلة العضلية.",
    carbsDesc: "وقود الجهاز العصبي المركزي ومخازن الجليكوجين.",
    fatDesc: "التوازن الهرموني وامتصاص الفيتامينات.",
    scientificNote: "ملاحظة علمية: هذه القيم تقريبية بناءً على خوارزمية Mifflin-St Jeor. للأداء المثالي، يُنصح بمراقبة معدلات القوة والوزن أسبوعياً.",
    methodTitle: "المنهجية العلمية",
    methodDesc: "كيف يقوم محرك البنا بتحليل بياناتك؟",
    method1Title: "معادلة Mifflin-St Jeor",
    method1Desc: "نعتمد في محرك البنا على معادلة Mifflin-St Jeor لأنها تعتبر الأحدث والأكثر دقة في الأبحاث العلمية الحديثة لحساب معدل الأيض الأساسي (BMR) مقارنة بالمعادلات القديمة.",
    method2Title: "معامل النشاط البدني",
    method2Desc: "يتم ضرب معدل الأيض الأساسي في معامل دقيق يعكس مستوى نشاطك الأسبوعي للحصول على إجمالي السعرات التي تحرقها يومياً (TDEE).",
    method3Title: "توزيع الماكروز",
    method3Desc: "يتم توزيع السعرات الحرارية بناءً على بروتوكولات الأداء العالي: بروتين كافٍ للبناء، دهون صحية للتوازن الهرموني، وكاربوهيدرات لدعم الطاقة.",
    method4Title: "التعديل المستمر",
    method4Desc: "الجسم البشري ديناميكي وليس آلة. هذه الأرقام هي نقطة البداية المثالية، ويجب التعديل عليها أسبوعياً بناءً على استجابة الجسم والوزن.",
    protocolTitle: "بروتوكول البنا",
    protocolDesc: "قواعد وأسس النظام الاحترافي",
    prot1Title: "الالتزام بالميزان",
    prot1Desc: "استخدم ميزان المطبخ لوزن كل طعامك. التقدير بالعين يؤدي إلى أخطاء فادحة في حساب السعرات.",
    prot2Title: "الترطيب الدائم",
    prot2Desc: "الماء هو أساس العمليات الحيوية وحرق الدهون. تأكد من شرب احتياجك اليومي الموضح في النتائج.",
    prot3Title: "النوم الجيد",
    prot3Desc: "الاستشفاء العضلي وحرق الدهون يحدث أثناء النوم. احرص على 7-9 ساعات من النوم العميق ليلاً.",
    prot4Title: "الاستمرارية",
    prot4Desc: "النتائج تحتاج إلى وقت. التزم بالبروتوكول لمدة لا تقل عن أسبوعين قبل إجراء أي تعديلات."
  },
  en: {
    brand: "ELBANNA CALC",
    protocol: "ELBANNA PROTOCOL",
    home: "Home",
    lab: "Sports Lab",
    method: "Methodology",
    start: "Start Calc",
    back: "Back to Home",
    heroTitle: "NUTRITION ENGINEERING",
    heroSub: "FOR ELITE ONLY",
    heroDesc: "No room for guessing in the lab. Elbanna System analyzes your metabolic rate with nano-precision based on latest research.",
    enterLab: "Enter Lab",
    securitySystem: "Security System",
    encryption: "Full Data Encryption",
    calcTitle: "Physiological Data Processing",
    calcSub: "Elbanna System extracting your protocol now",
    weight: "Current Weight (kg)",
    height: "Total Height (cm)",
    age: "Chronological Age",
    gender: "Biological Gender",
    male: "Male",
    female: "Female",
    activity: "Physical Activity Level",
    goal: "Strategic Goal",
    generate: "Generate Protocol",
    engine: "Elbanna Engine",
    verified: "Verified Protocol",
    calories: "Daily Calories Required",
    bmr: "Basal Metabolic Rate (BMR)",
    bmi: "Body Mass Index (BMI)",
    water: "Hydration (Water)",
    macros: "Macronutrient Structure",
    protein: "High Protein",
    carbs: "Energy Carbs",
    fat: "Healthy Fats",
    footerNote: "Developed by Ahmed Elbanna - Cyber Security Student",
    dir: "ltr",
    activityOptions: {
      1.2: "Sedentary (No Exercise)",
      1.375: "Lightly Active (1-3 Days)",
      1.55: "Moderately Active (3-5 Days)",
      1.725: "Very Active (6-7 Days)",
      1.9: "Extra Active (Physical Job & Training)"
    },
    goalOptions: {
      weight_loss: "Fat Loss",
      maintenance: "Maintenance",
      weight_gain: "Muscle Gain"
    },
    bmiStatusDict: {
      underweight: "Underweight",
      normal: "Normal Weight",
      overweight: "Overweight",
      obese: "Obese"
    },
    proteinDesc: "Recovery & Building protocol. Essential for muscle preservation.",
    carbsDesc: "CNS fuel and glycogen stores for high performance.",
    fatDesc: "Hormonal balance and vitamin absorption.",
    scientificNote: "Scientific Note: These are approximations based on Mifflin-St Jeor algo. For optimal performance, monitor strength and weight weekly.",
    methodTitle: "Scientific Methodology",
    methodDesc: "How does the Elbanna Engine analyze your data?",
    method1Title: "Mifflin-St Jeor Equation",
    method1Desc: "We rely on the Mifflin-St Jeor equation because it is considered the most recent and accurate in modern scientific research for calculating Basal Metabolic Rate (BMR) compared to older equations.",
    method2Title: "Physical Activity Multiplier",
    method2Desc: "The BMR is multiplied by a precise factor reflecting your weekly activity level to get your Total Daily Energy Expenditure (TDEE).",
    method3Title: "Macros Distribution",
    method3Desc: "Calories are distributed based on high-performance protocols: adequate protein for building, healthy fats for hormonal balance, and carbohydrates to support energy.",
    method4Title: "Continuous Adjustment",
    method4Desc: "The human body is dynamic, not a machine. These numbers are a starting point, and should be adjusted weekly based on your body's response and weight.",
    protocolTitle: "Elbanna Protocol",
    protocolDesc: "Rules and foundations of the professional system",
    prot1Title: "Scale Commitment",
    prot1Desc: "Use a kitchen scale to weigh all your food. Visual estimation leads to fatal errors in calorie counting.",
    prot2Title: "Constant Hydration",
    prot2Desc: "Water is the basis of vital processes and fat burning. Make sure to drink your daily needs shown in the results.",
    prot3Title: "Quality Sleep",
    prot3Desc: "Muscle recovery and fat burning happen during sleep. Ensure 7-9 hours of deep sleep nightly.",
    prot4Title: "Consistency",
    prot4Desc: "Results take time. Stick to the protocol for at least two weeks before making any adjustments."
  }
};

let currentLang = "ar";
let isDarkMode = true;
let currentTab = "home";

// المتغيرات الخاصة بالمدخلات
let weight = 75;
let height = 175;
let age = 25;
let gender = "male";
let activity = 1.55;
let goal = "maintenance";

// دالة لتحديث الواجهة بناءً على اللغة
function updateUI() {
  const t = translations[currentLang];
  document.documentElement.dir = t.dir;

  // تحديث النصوص
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) {
      el.innerText = t[key];
    }
  });

  // تحديث الخيارات
  const activitySelect = document.getElementById("activity-select");
  if (activitySelect) {
    activitySelect.innerHTML = "";
    Object.keys(t.activityOptions).forEach(val => {
      let opt = document.createElement("option");
      opt.value = val;
      opt.innerText = t.activityOptions[val];
      if (parseFloat(val) === activity) opt.selected = true;
      activitySelect.appendChild(opt);
    });
  }

  // تحديث الأزرار
  updateTabStyles();
}

function toggleTheme() {
  isDarkMode = !isDarkMode;
  document.documentElement.classList.toggle("light", !isDarkMode);
}

function toggleLang() {
  currentLang = currentLang === "ar" ? "en" : "ar";
  document.getElementById("lang-toggle-btn").innerText = currentLang === "ar" ? "EN" : "AR";
  updateUI();
  // إعادة الحساب لو النتائج موجودة عشان نحدث النصوص بتاعتها
  if (document.getElementById("calc-results").style.display !== "none") {
    calculateNutrition();
  }
}

function switchTab(tab) {
  currentTab = tab;
  document.getElementById("home-section").style.display = tab === "home" ? "block" : "none";
  document.getElementById("calc-section").style.display = tab === "calc" ? "block" : "none";
  document.getElementById("method-section").style.display = tab === "method" ? "block" : "none";
  document.getElementById("protocol-section").style.display = tab === "protocol" ? "block" : "none";
  
  if (tab === "home") document.getElementById("home-section").style.animation = "fadeIn 0.5s ease-out forwards";
  if (tab === "calc") document.getElementById("calc-section").style.animation = "fadeIn 0.5s ease-out forwards";
  if (tab === "method") document.getElementById("method-section").style.animation = "fadeIn 0.5s ease-out forwards";
  if (tab === "protocol") document.getElementById("protocol-section").style.animation = "fadeIn 0.5s ease-out forwards";

  updateTabStyles();
}

function updateTabStyles() {
  const tabs = ["tab-home", "tab-calc", "tab-method", "tab-protocol", "tab-home-mob", "tab-calc-mob", "tab-method-mob", "tab-protocol-mob"];
  const tabNames = ["home", "calc", "method", "protocol", "home", "calc", "method", "protocol"];
  tabs.forEach((id, index) => {
    const el = document.getElementById(id);
    if (!el) return;
    
    const isMobile = id.includes("-mob");
    const baseTextClass = isMobile ? "whitespace-nowrap font-black text-xs transition-all" : "font-black text-sm transition-all";
    
    if (tabNames[index] === currentTab) {
      el.className = `${baseTextClass} text-primary-fixed border-b-2 border-primary-fixed pb-1`;
    } else {
      el.className = `${baseTextClass} hover:text-primary-fixed text-on-surface-variant pb-1 border-b-2 border-transparent`;
    }
  });
}

function setGender(g) {
  gender = g;
  document.getElementById("btn-male").className = `p-4 font-black border transition-all uppercase text-sm ${g === 'male' ? 'bg-primary-fixed text-on-primary-fixed border-primary-fixed' : 'bg-background border-surface-variant text-on-surface-variant'}`;
  document.getElementById("btn-female").className = `p-4 font-black border transition-all uppercase text-sm ${g === 'female' ? 'bg-primary-fixed text-on-primary-fixed border-primary-fixed' : 'bg-background border-surface-variant text-on-surface-variant'}`;
}

// دوال لضمان واقعية الأرقام المدخلة
function enforceLimits(el, maxLength) {
  if (el.value.length > maxLength) {
    el.value = el.value.slice(0, maxLength);
  }
}

function clampOnBlur(el, min, max) {
  if (el.value === "") {
    el.value = min;
    return;
  }
  let val = parseFloat(el.value);
  if (val < min) el.value = min;
  if (val > max) el.value = max;
}

function setGoal(g) {
  goal = g;
  const goals = ["weight_loss", "maintenance", "weight_gain"];
  goals.forEach(id => {
    document.getElementById("btn-goal-" + id).className = `p-3 font-black border transition-all text-[10px] ${g === id ? 'bg-secondary-container text-white border-secondary-container' : 'bg-background border-surface-variant text-on-surface-variant font-bold'}`;
  });
}

function calculateNutrition() {
  weight = parseFloat(document.getElementById("input-weight").value);
  height = parseFloat(document.getElementById("input-height").value);
  age = parseInt(document.getElementById("input-age").value);
  activity = parseFloat(document.getElementById("activity-select").value);

  const t = translations[currentLang];

  if (age < 14 || age > 100 || weight < 30 || weight > 400 || height < 100 || height > 250) {
    alert(currentLang === "ar" ? "إدخل بيانات عدلة يا بطل.. متهزرش معانا!" : "Enter real data, don't play around!");
    return;
  }

  let bmr = (10 * weight) + (6.25 * height) - (5 * age);
  if (gender === "male") bmr += 5; else bmr -= 161;

  const tdee = Math.round(bmr * activity);

  let targetCalories = tdee;
  if (goal === "weight_loss") targetCalories = tdee - 500;
  if (goal === "weight_gain") targetCalories = tdee + 500;

  const protein = weight * 2.2;
  const fat = (targetCalories * 0.25) / 9;
  const carbs = (targetCalories - (protein * 4) - (fat * 9)) / 4;
  const water = (weight * 0.035) + 0.5;

  const bmi = (weight / Math.pow((height / 100), 2)).toFixed(1);
  let bmiStatus = t.bmiStatusDict.normal;
  let bmiColor = "text-primary-fixed";

  if (bmi < 18.5) { bmiStatus = t.bmiStatusDict.underweight; bmiColor = "text-yellow-500"; }
  else if (bmi >= 25 && bmi < 30) { bmiStatus = t.bmiStatusDict.overweight; bmiColor = "text-orange-500"; }
  else if (bmi >= 30) { bmiStatus = t.bmiStatusDict.obese; bmiColor = "text-red-500"; }

  // تحديث الأرقام في الشاشة
  document.getElementById("res-target").innerText = targetCalories;
  document.getElementById("res-target-sub").innerText = (currentLang === "ar" ? "لتحقيق " : "To achieve ") + t.goalOptions[goal];

  document.getElementById("res-bmr").innerText = Math.round(bmr);
  document.getElementById("res-bmr-sub").innerText = currentLang === "ar" ? "سعرة أثناء الراحة" : "Resting Calories";

  let bmiEl = document.getElementById("res-bmi");
  bmiEl.innerText = bmi;
  bmiEl.className = `text-3xl font-black mt-1 ${bmiColor}`;

  let bmiStatusEl = document.getElementById("res-bmi-status");
  bmiStatusEl.innerText = bmiStatus;
  bmiStatusEl.className = `text-[10px] font-bold ${bmiColor}`;

  document.getElementById("res-water").innerText = water.toFixed(1) + "L";
  document.getElementById("res-water-sub").innerText = currentLang === "ar" ? "لتر / يومياً" : "Liters / Day";

  document.getElementById("res-protein").innerText = Math.round(protein) + "g";
  document.getElementById("res-carbs").innerText = Math.round(carbs) + "g";
  document.getElementById("res-fat").innerText = Math.round(fat) + "g";


  const resDiv = document.getElementById("calc-results");
  resDiv.style.display = "flex";

  setTimeout(() => {
    resDiv.scrollIntoView({ behavior: "smooth" });
  }, 100);
}

window.onload = () => {
  updateUI();
  switchTab("home");
  setGender("male");
  setGoal("maintenance");

  document.styleSheets[0].insertRule(`
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `, document.styleSheets[0].cssRules.length);

  document.getElementById("home-section").style.animation = "fadeIn 0.5s ease-out forwards";
  document.getElementById("calc-section").style.animation = "fadeIn 0.5s ease-out forwards";
};
