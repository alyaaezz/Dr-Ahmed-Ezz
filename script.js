// ==========================================================================
// 🦷 DentalCare Pro - Smart Clinic Management System Engine
// ==========================================================================
const SUPABASE_URL = "https://inwaikailomwnfprfhyt.supabase.co";
const SUPABASE_KEY = "sb_publishable_4jZjFsQpLUie1y8m7qjAKA_fQR327OZ";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const DOCTOR_PHONE = "201067292049"; 
const ADMIN_PASSWORD = "DrAME015010#"; 

// مواعيد العمل المقررة داخل العيادة
const CLINIC_WORKING_HOURS = ["16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];

// 🤖 مصفوفة الردود السريعة للشات بوت للأسنان
const chatbotKnowledge = [
    {
        keywords: ["عنوان", "فين", "مكان", "فين العيادة", "location", "address", "العنوان","موقع العيادة"],
        en: "📍 Clinic Location: Akhnaway, Tanta Center, El-Kobery El-Wastany.",
        ar: "📍 عيادتنا تنورك! عنوان د. أحمد مسعد عز: اخناواي مركز طنطا - الكوبري الوسطاني."
    },
    {
        keywords: ["خدمات", "الخدمات", "بتعملوا ايه", "services", "متوفرة"],
        en: "🦷 Our services: Fillings, Extractions, Cleaning, Orthodontics, Surgery, and Pediatric dentistry.",
        ar: "🦷 الخدمات المتوفرة بالعيادة: حشو تجميلي، علاج عصب، تنظيف الجير، تقويم، وجراحات الفم والأسنان."
    },
    {
        keywords: ["سعر الكشف", "اسعار الكشف", "أسعار الكشف", "الكشف بكام", "ثمن الكشف", "الكشف"],
        en: "💰 Check-up fee is 100 EGP, and Friday is free of charge.",
        ar: "💰تماماًةسعر الكشف: 100 جنيه فقط، ويوم الجمعة مخصص مجاناً !"
    },
    {
        keywords: ["رقم الدكتور", "رقم تليفون", "موبايل", "رقم العيادة", "اتواصل", "phone", "number", "تليفون"],
        en: "📞 You can contact Dr. Ahmed directly at: 01067292049",
        ar: "📞 يمكنك التواصل مع عيادة د. أحمد مسعد عز مباشرة عبر الرقم التالي: 01067292049"
    },
    {
        keywords: ["بكام الحشو", "سعر الحشو", "بكام القلع", "بكام التنضيف", "بكام التقويم", "سعر التقويم", "تكلفة", "بكام"],
        en: "💬 For specific treatment prices, please contact the doctor directly.",
        ar: "💬 تختلف تكلفة الخامات والعلاجات حسب حالة السن، يرجى تشريفنا بالكشف أو مراسلة الطبيب بالرقم الخاص لمعاينة الحالة بدقة."
    },
    {
        keywords: ["مواعيد", "المواعيد", "شغالين امتى", "ساعات العمل"],
        en: "🕒 Working hours are everyday from 4:00 PM to 10:00 PM.",
        ar: "🕒 مواعيد العيادة المستقرة: يومياً من الساعة 4 مساءً حتى الساعة 10 مساءً."
    }
];

// 🌍 مصفوفة اللغات والتوطين الكاملة للسيستم
const localization = {
    ar: {
        logoTitle: 'دكتور<span class="text-primary">احمد مسعد عز</span>', logoSub: "اخصائي طب وجراحة الفم والاسنان",
        titleBook: "حجز موعد جديد سريع 🦷", subBook: "قم بملء البيانات لتأكيد حجزك فورياً بالسيستم",
        lblName: "اسم المريض ثلاثي:", lblPhone: "رقم الواتساب (بالصيغة الدولية):", lblService: "الخدمة المطلوبة:",
        lblDate: "تاريخ الحجز:", lblTime: "التوقيت المتاح:", optServicePlaceholder: "اختر الخدمة...",
        optTimePlaceholder: "اختر التاريخ أولاً...", btnConfirmBook: "<i class='far fa-check-circle'></i> تأكيد الموعد وحفظه بالسيستم 🚀",
        botName: "المساعد الذكي للدكتور أحمد", txtOnline: "متصل الآن بالذكاء الاصطناعي", placeholder: "اكتب سؤالك هنا...",
        btnDash: "لوحة التحكم", txtSuggestTitle: "<i class='fas fa-lightbulb text-warning'></i> الموعد محجوز. نقترح عليك هذه المواعيد البديلة المتاحة المتبقية اليوم:",
        welcome: "👋 مرحباً بك في عيادة دكتور أحمد مسعد عز لطب الأسنان! أنا مساعدك الذكي المخصص هنا لمساعدتك والإجابة على أي استفسار يخص العناوين، الأسعار أو المواعيد فوراً.",
        fallback: "برجاء التواصل مع دكتور احمد مباشرة لمعرفة أدق التفاصيل الطبية لحالتك عبر الرقم 01067292049",
        validName: "⚠️ يرجى إدخال الاسم ثلاثياً بشكل صحيح لحفظ السجل.",
        validPhone: "⚠️ يرجى إدخال رقم واتساب صحيح بالصيغة الدولية (مثال: 201067292049).",
        validService: "⚠️ يرجى اختيار الخدمة الطبية المطلوبة أولاً.",
        validDate: "⚠️ يرجى تحديد تاريخ صالح ومستقبلي للحجز.",
        validTime: "⚠️ يرجى اختيار ساعة حجز صحيحة.",
        toastSuccess: "🎉 تم حجز موعدك بنجاح، بانتظار رسالة تأكيد على الواتساب من الدكتور أحمد عز.",
        toastConflict: "❌ خطأ: التوقيت المختار محجوز مسبقاً! يرجى مراجعة المقترحات البديلة المتاحة."
    },
    en: {
        logoTitle: 'Dr. Ahmed Mosad Ezz <span class="text-primary">Dental</span>', logoSub: "Clinic Management & AI System",
        titleBook: "Book a Fast Appointment 🦷", subBook: "Fill the form to confirm your reservation instantly",
        lblName: "Patient Full Name:", lblPhone: "WhatsApp Number (Int. Format):", lblService: "Required Service:",
        lblDate: "Booking Date:", lblTime: "Available Time:", optServicePlaceholder: "Select Service...",
        optTimePlaceholder: "Select Date First...", btnConfirmBook: "<i class='far fa-check-circle'></i> Confirm & Save Appointment 🚀",
        botName: "Dr. Ahmed's AI Assistant", txtOnline: "Online via Intelligence Grid", placeholder: "Type your question here...",
        btnDash: "Dashboard", txtSuggestTitle: "<i class='fas fa-lightbulb text-warning'></i> Slot unavailable. Alternative free slots for today:",
        welcome: "👋 Welcome to Dr. Ahmed Mosad Ezz dental clinic! I am your AI assistant, ready to answer questions about location, services, and booking updates.",
        fallback: "Please contact Dr. Ahmed directly for further information via: 01067292049",
        validName: "⚠️ Please enter a valid full name to create a record.",
        validPhone: "⚠️ Please enter a valid international WhatsApp number (e.g., 201067292049).",
        validService: "⚠️ Please select a required dental service.",
        validDate: "⚠️ Please choose a valid upcoming booking date.",
        validTime: "⚠️ Please pick an available time slot.",
        toastSuccess: "🎉 Your appointment was booked successfully! Waiting for a WhatsApp confirmation message from Dr. Ahmed.",
        toastConflict: "❌ Error: This time slot is already booked! Please review alternative slots."
    }
};

let currentLang = "ar";
let appointments = [];

// ==========================================================================
// 📦 جلب البيانات السحابية الحالية (Supabase Fetch)
// ==========================================================================
async function fetchSupabaseData() {
    const { data, error } = await supabaseClient
        .from('appointments')
        .select('*')
        .order('created_at', { ascending: false });
        
    if (!error && data) {
        appointments = data;
    } else {
        console.error("خطأ أثناء جلب البيانات:", error);
    }
}

// ==========================================================================
// 🎨 وحدة معالجة الواجهة واللغات
// ==========================================================================
function initLanguageToggle() {
    const btn = document.getElementById("btn-lang-toggle");
    btn.addEventListener("click", () => {
        currentLang = currentLang === "ar" ? "en" : "ar";
        btn.querySelector(".lang-text").innerText = currentLang === "ar" ? "English" : "العربية";
        applyLocalization();
    });
}

function applyLocalization() {
    const trans = localization[currentLang];
    document.body.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    document.documentElement.lang = currentLang;

    document.getElementById("txt-logo-title").innerHTML = trans.logoTitle;
    document.getElementById("txt-logo-sub").innerText = trans.logoSub;
    document.getElementById("title-book").innerText = trans.titleBook;
    document.getElementById("sub-book").innerText = trans.subBook;
    document.getElementById("lbl-name").innerText = trans.lblName;
    document.getElementById("lbl-phone").innerText = trans.lblPhone;
    document.getElementById("lbl-service").innerText = trans.lblService;
    document.getElementById("lbl-date").innerText = trans.lblDate;
    document.getElementById("lbl-time").innerText = trans.lblTime;
    document.getElementById("opt-service-placeholder").innerText = trans.optServicePlaceholder;
    document.getElementById("opt-time-placeholder").innerText = trans.optTimePlaceholder;
    document.getElementById("btn-confirm-book").innerHTML = trans.btnConfirmBook;
    document.getElementById("txt-bot-name").innerText = trans.botName;
    document.getElementById("txt-online").innerText = trans.txtOnline;
    document.getElementById("userInput").placeholder = trans.placeholder;
    // document.getElementById("lbl-btn-dash").innerText = trans.btnDash;
    document.getElementById("txt-suggest-title").innerHTML = trans.txtSuggestTitle;

    resetChatHistory();
    handleDateChange();
}

function initThemeToggle() {
    const btn = document.getElementById("btn-theme-toggle");
    btn.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        const isDark = document.body.classList.contains("dark-theme");
        btn.innerHTML = isDark ? `<i class="fas fa-sun"></i>` : `<i class="fas fa-moon"></i>`;
    });
}

function showToast(message, isError = false) {
    const toast = document.getElementById("toast");
    toast.innerText = message;
    toast.style.borderRightColor = isError ? "var(--danger-color)" : "var(--success-color)";
    
    toast.classList.remove("hidden");
    setTimeout(() => toast.classList.add("show"), 50);
    
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.classList.add("hidden"), 300);
    }, 5000);
}

// ==========================================================================
// 🗓️ نظام الجدولة وحجز مواعيد العيادة
// ==========================================================================
function initBookingEngine() {
    const dateInput = document.getElementById("booking-date");
    const form = document.getElementById("booking-form");

    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;

    dateInput.addEventListener("change", handleDateChange);
    form.addEventListener("submit", processFormSubmission);
}

function handleDateChange() {
    const dateVal = document.getElementById("booking-date").value;
    const timeSelect = document.getElementById("booking-time");
    const suggestBox = document.getElementById("suggestion-box");

    if (!dateVal) {
        timeSelect.disabled = true;
        return;
    }

    timeSelect.disabled = false;
    timeSelect.innerHTML = "";
    suggestBox.classList.add("hidden");

    const bookedHours = appointments
        .filter(app => app.date === dateVal)
        .map(app => app.time);

    let hasAvailable = false;
    CLINIC_WORKING_HOURS.forEach(hour => {
        const opt = document.createElement("option");
        opt.value = hour;
        
        const parsedHour = parseInt(hour.split(":")[0]);
        const displayTime = parsedHour > 12 
            ? `${parsedHour - 12}:00 PM` 
            : parsedHour === 12 ? "12:00 PM" : `${parsedHour}:00 AM`;

        if (bookedHours.includes(hour)) {
            opt.disabled = true;
            opt.innerText = `${displayTime} (${currentLang === 'ar' ? 'غير متاح ❌' : 'Booked ❌'})`;
        } else {
            opt.innerText = displayTime;
            hasAvailable = true;
        }
        timeSelect.appendChild(opt);
    });

    if (!hasAvailable) {
        timeSelect.innerHTML = `<option value="" disabled selected>${currentLang === 'ar' ? '❌ لا توجد مواعيد متاحة اليوم' : '❌ No slots available'}</option>`;
    }
}

function processFormSubmission(e) {
    e.preventDefault();
    const trans = localization[currentLang];

    const name = document.getElementById("patient-name").value.trim();
    let phone = document.getElementById("patient-phone").value.trim();
    const service = document.getElementById("patient-service").value;
    const date = document.getElementById("booking-date").value;
    const time = document.getElementById("booking-time").value;

    if (name.length < 3) return showToast(trans.validName, true);
    if (!/^\d{10,14}$/.test(phone)) return showToast(trans.validPhone, true);
    if (!service) return showToast(trans.validService, true);
    if (!date) return showToast(trans.validDate, true);
    if (!time) return showToast(trans.validTime, true);

    if (phone.startsWith("01")) {
        phone = "2" + phone;
    }

    const isConflict = appointments.some(app => app.date === date && app.time === time);
    if (isConflict) {
        showToast(trans.toastConflict, true);
        triggerSmartSuggestions(date);
        return;
    }

    const newBooking = { name, phone, service, date, time };

// الحفظ المباشر في سوبابيز
    supabaseClient.from('appointments').insert([newBooking])
    .then(({ error }) => {
        if (error) throw error;
        showToast(trans.toastSuccess, false);
        document.getElementById("booking-form").reset();
        
        // 1. إضافة الحجز الجديد فوراً في أول المصفوفة المحلية
        appointments.unshift(newBooking);
        
        // 2. تحديث جدول المواعيد وإعادة رسمه في نفس اللحظة بدون ريفريش
        if (typeof renderAppointmentsTable === "function") {
            renderAppointmentsTable();
        }
        handleDateChange();
    })
    .catch((error) => {
        console.error("Error saving booking: ", error);
        showToast("حدث خطأ أثناء الحفظ بالسيرفر", true);
    });
}

function triggerSmartSuggestions(date) {
    const suggestBox = document.getElementById("suggestion-box");
    const slotsContainer = document.getElementById("suggestion-slots");
    slotsContainer.innerHTML = "";

    const bookedHours = appointments.filter(app => app.date === date).map(app => app.time);
    const freeSlots = CLINIC_WORKING_HOURS.filter(hour => !bookedHours.includes(hour));

    if (freeSlots.length > 0) {
        suggestBox.classList.remove("hidden");
        freeSlots.slice(0, 3).forEach(slot => {
            const btn = document.createElement("button");
            btn.className = "suggest-btn";
            btn.type = "button";
            btn.innerText = slot;
            btn.addEventListener("click", () => {
                document.getElementById("booking-time").value = slot;
                suggestBox.classList.add("hidden");
            });
            slotsContainer.appendChild(btn);
        });
    }
}

function sendConfirmationWhatsApp(booking) {
    // كود تحويل الساعة من صيغة 24 إلى صيغة 12 ساعة AM/PM
    const parsedHour = parseInt(booking.time.split(":")[0]);
    const displayTime = parsedHour > 12 
        ? `${parsedHour - 12}:00 PM` 
        : parsedHour === 12 ? "12:00 PM" : `${parsedHour}:00 AM`;

    const message = currentLang === "ar" 
        ? `مرحباً بكِ أ/ *${booking.name}*، تم تأكيد موعد حجزكِ بنجاح في عيادة الدكتور أحمد مسعد عز للأسنان 🦷.\n\n• *الخدمة المطلوبة:* ${booking.service}\n• *التاريخ:* ${booking.date}\n• *الساعة:* ${displayTime}\n\nننتظر تشريفكِ لنا في الموعد المحدد! ✨`
        : `Hello *${booking.name}*, your dental appointment has been fully confirmed by Dr. Ahmed Mosad Ezz 🦷.\n\n• *Service:* ${booking.service}\n• *Date:* ${booking.date}\n• *Time:* ${displayTime}\n\nWe look forward to your visit! ✨`;

    const waLink = `https://wa.me/${booking.phone}?text=${encodeURIComponent(message)}`;
    window.open(waLink, "_blank");
}


// ==========================================================================
// 🤖 وحدة إدارة وتشغيل الشات بوت العائم (Widget Setup)
// ==========================================================================
function initChatbotEngine() {
    const toggleBtn = document.getElementById("chatbot-toggle-btn");
    const chatContainer = document.getElementById("chatbot-container");
    const sendBtn = document.getElementById("sendBtn");
    const userInput = document.getElementById("userInput");
    const resetBtn = document.getElementById("btn-reset-chat");

    toggleBtn.addEventListener("click", () => {
        chatContainer.classList.toggle("hidden-chat");
        const isClosed = chatContainer.classList.contains("hidden-chat");
        
        if(isClosed) {
            toggleBtn.querySelector(".chat-icon-open").classList.remove("hidden");
            toggleBtn.querySelector(".chat-icon-close").classList.add("hidden");
        } else {
            toggleBtn.querySelector(".chat-icon-open").classList.add("hidden");
            toggleBtn.querySelector(".chat-icon-close").classList.remove("hidden");
            document.getElementById("userInput").focus();
        }
    });

    sendBtn.addEventListener("click", handleUserMessageSubmit);
    userInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") handleUserMessageSubmit();
    });
    resetBtn.addEventListener("click", resetChatHistory);

    resetChatHistory();
}

function resetChatHistory() {
    const chatBody = document.getElementById("chatBody");
    chatBody.innerHTML = "";
    
    appendMessage(localization[currentLang].welcome, "bot");
    renderQuickReplies();
}

function renderQuickReplies() {
    const container = document.getElementById("quickReplies");
    container.innerHTML = "";

    const tags = currentLang === "ar" 
        ? ["موقع العيادة 📍", "الخدمات المتاحة 🦷", "أسعار الكشف 💰", "رقم تليفون الدكتور 📞"]
        : ["Location 📍", "Dental Services 🦷", "Check-up Price 💰", "Doctor Phone 📞"];

    tags.forEach(tag => {
        const btn = document.createElement("button");
        btn.className = "reply-btn";
        btn.innerText = tag;
        btn.addEventListener("click", () => {
            appendMessage(tag, "user");
            processChatBotCore(tag);
        });
        container.appendChild(btn);
    });
}

function handleUserMessageSubmit() {
    const input = document.getElementById("userInput");
    const text = input.value.trim();
    if (!text) return;

    appendMessage(text, "user");
    input.value = "";
    processChatBotCore(text);
}

function appendMessage(text, sender) {
    const chatBody = document.getElementById("chatBody");
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${sender}`;
    messageDiv.innerHTML = `
        ${sender === 'bot' ? '<div class="bot-avatar"><i class="fas fa-user-md"></i></div>' : ''}
        <div class="msg-text">
            ${text}
            <span class="msg-time">${timeStr}</span>
        </div>
    `;

    chatBody.appendChild(messageDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function processChatBotCore(inputText) {
    const normalizedText = inputText.toLowerCase().trim();
    let foundReply = null;

    if (normalizedText.includes("حجز") || normalizedText.includes("موعد") || normalizedText.includes("book") || normalizedText.includes("appointment")) {
        document.getElementById("booking-card").scrollIntoView({ behavior: 'smooth' });
        document.getElementById("patient-name").focus();
        setTimeout(() => {
            appendMessage(currentLang === "ar" 
                ? "💡 تفضل بملء بياناتك داخل استمارة الحجز الملونة على الشاشة وسيحفظ السيستم طلبك فوراً!"
                : "💡 Step forward! Fill your details inside the on-screen booking block to lock your slot.", "bot");
        }, 500);
        return;
    }

    for (const data of chatbotKnowledge) {
        const matched = data.keywords.some(keyword => normalizedText.includes(keyword));
        if (matched) {
            foundReply = currentLang === "ar" ? data.ar : data.en;
            break;
        }
    }

    setTimeout(() => {
        const finalReply = foundReply ? foundReply : localization[currentLang].fallback;
        appendMessage(finalReply, "bot");
    }, 400);
}

// ==========================================================================
// 👨‍⚕️ لوحة تحكم وإدارة الطبيب (Admin Dashboard) والربط اللحظي (Realtime)
// ==========================================================================
function initAdminDashboard() {
    const secretLogo = document.getElementById('secret-logo');
    const closeDashBtn = document.getElementById("btn-close-dash");
    const loginCloseBtn = document.getElementById("btn-login-close");
    const loginSubmitBtn = document.getElementById("btn-login-submit");

    if (secretLogo) {
        secretLogo.addEventListener("click", () => {
            document.getElementById("login-modal").classList.remove("hidden");
            document.getElementById("doctor-password").focus();
        });
    }

    loginCloseBtn.addEventListener("click", () => {
        document.getElementById("login-modal").classList.add("hidden");
        document.getElementById("doctor-password").value = "";
        document.getElementById("login-error").classList.add("hidden");
    });

    loginSubmitBtn.addEventListener("click", processAdminAuth);
    document.getElementById("doctor-password").addEventListener("keypress", (e) => {
        if(e.key === "Enter") processAdminAuth();
    });

    closeDashBtn.addEventListener("click", () => {
        document.getElementById("doctor-dashboard").classList.add("hidden");
        document.getElementById("client-view").classList.remove("hidden");
    });

    // تفعيل خاصية الاستماع اللحظي للتعديلات بقاعدة البيانات فوراً
    listenToAppointmentsRealtime();
}

function processAdminAuth() {
    const passwordInput = document.getElementById("doctor-password").value;
    if (passwordInput === ADMIN_PASSWORD) {
        document.getElementById("login-modal").classList.add("hidden");
        document.getElementById("doctor-password").value = "";
        document.getElementById("login-error").classList.add("hidden");
        
        document.getElementById("client-view").classList.add("hidden");
        document.getElementById("doctor-dashboard").classList.remove("hidden");
        renderAppointmentsTable();
    } else {
        document.getElementById("login-error").classList.remove("hidden");
    }
}

async function listenToAppointmentsRealtime() {
    // الإنصات اللحظي للتحديثات (Realtime)
    supabaseClient.channel('custom-all-channel')
    .on('postgres_changes', { event: '*', filter: 'table=eq.appointments' }, async () => {
        await fetchSupabaseData();
        handleDateChange();
        if (!document.getElementById("doctor-dashboard").classList.contains("hidden")) {
            renderAppointmentsTable();
        }
    })
    .subscribe();
}
function renderAppointmentsTable() {
    const listContainer = document.getElementById("appointments-list");
    const emptyState = document.getElementById("empty-state");
    listContainer.innerHTML = "";

    document.getElementById("stat-count").innerText = appointments.length;
    const todayStr = new Date().toISOString().split('T')[0];
    document.getElementById("stat-today").innerText = appointments.filter(app => app.date === todayStr).length;

    if (appointments.length === 0) {
        emptyState.classList.remove("hidden");
        return;
    }
    emptyState.classList.add("hidden");

    appointments.forEach(app => {
        const parsedHour = parseInt(app.time.split(":")[0]);
        const displayTime = parsedHour > 12 
            ? `${parsedHour - 12}:00 PM` 
            : parsedHour === 12 ? "12:00 PM" : `${parsedHour}:00 AM`;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td><strong>${app.name}</strong></td>
            <td><a href="https://wa.me/${app.phone}" target="_blank" style="color: var(--primary-color); text-decoration: none;"><i class="fab fa-whatsapp"></i> ${app.phone}</a></td>
            <td><span class="badge-service">${app.service}</span></td>
            <td>${app.date}</td>
            <td><span class="badge-time">${displayTime}</span></td>
            <td>
                <button class="btn-approve" data-id="${app.id}" title="تأكيد الموعد وإرسال رسالة"><i class="fas fa-check-circle"></i> تأكيد</button>
                <button class="btn-delete" data-id="${app.id}" title="إلغاء وحذف الموعد"><i class="far fa-trash-alt"></i></button>
            </td>
        `;
        listContainer.appendChild(row);
    });

    document.querySelectorAll(".btn-approve").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const idToApprove = parseInt(e.currentTarget.getAttribute("data-id"));
            const targetBooking = appointments.find(app => app.id === idToApprove);
            if (targetBooking) {
                sendConfirmationWhatsApp(targetBooking);
                showToast(currentLang === "ar" ? "جاري فتح واتساب لإرسال رسالة تأكيد الحجز..." : "Opening WhatsApp to send confirmation...", false);
            }
        });
    });

    document.querySelectorAll(".btn-delete").forEach(btn => {
        btn.addEventListener("click", async (e) => {
            const idToDelete = parseInt(e.currentTarget.getAttribute("data-id"));
            
            const { error } = await supabaseClient.from('appointments').delete().eq('id', idToDelete);
            
            if(!error) {
                showToast(currentLang === "ar" ? "تم حذف الموعد وإلغاؤه بنجاح من السيرفر." : "Appointment canceled and erased from server.", false);
                appointments = appointments.filter(app => app.id !== idToDelete);
                renderAppointmentsTable();
                handleDateChange();
            } else {
                showToast("حدث خطأ أثناء محاولة الحذف", true);
            }
        });
    });
}

// ==========================================================================
// 👨‍⚕️ لوحة تحكم وإدارة الطبيب (Admin Dashboard) والربط اللحظي (Realtime)
// ==========================================================================
function initAdminDashboard() {
    const secretLogo = document.getElementById('secret-logo');
    const closeDashBtn = document.getElementById("btn-close-dash");
    const loginCloseBtn = document.getElementById("btn-login-close");
    const loginSubmitBtn = document.getElementById("btn-login-submit");

    if (secretLogo) {
        secretLogo.addEventListener("click", () => {
            document.getElementById("login-modal").classList.remove("hidden");
            document.getElementById("doctor-password").focus();
        });
    }

    loginCloseBtn.addEventListener("click", () => {
        document.getElementById("login-modal").classList.add("hidden");
        document.getElementById("doctor-password").value = "";
        document.getElementById("login-error").classList.add("hidden");
    });

    loginSubmitBtn.addEventListener("click", processAdminAuth);
    document.getElementById("doctor-password").addEventListener("keypress", (e) => {
        if(e.key === "Enter") processAdminAuth();
    });

    closeDashBtn.addEventListener("click", () => {
        document.getElementById("doctor-dashboard").classList.add("hidden");
        document.getElementById("client-view").classList.remove("hidden");
    });

    listenToAppointmentsRealtime();
}

function processAdminAuth() {
    const passwordInput = document.getElementById("doctor-password").value;
    if (passwordInput === ADMIN_PASSWORD) {
        document.getElementById("login-modal").classList.add("hidden");
        document.getElementById("doctor-password").value = "";
        document.getElementById("login-error").classList.add("hidden");
        
        document.getElementById("client-view").classList.add("hidden");
        document.getElementById("doctor-dashboard").classList.remove("hidden");
        renderAppointmentsTable();
    } else {
        document.getElementById("login-error").classList.remove("hidden");
    }
}

async function listenToAppointmentsRealtime() {
    supabaseClient.channel('custom-all-channel')
    .on('postgres_changes', { event: '*', filter: 'table=eq.appointments' }, async () => {
        await fetchSupabaseData();
        
        if (document.getElementById("booking-date")) {
            handleDateChange();
        }
        
        const dashboard = document.getElementById("doctor-dashboard");
        if (dashboard && !dashboard.classList.contains("hidden")) {
            if (typeof renderAppointmentsTable === "function") {
                renderAppointmentsTable();
            }
        }
    })
    .subscribe();
}

// ==========================================================================
// 🏁 نقطة البدء والانطلاق المركزية للنظام
// ==========================================================================
window.addEventListener("DOMContentLoaded", async () => {
    await fetchSupabaseData();
    
    initLanguageToggle();
    initThemeToggle();
    initBookingEngine();
    initChatbotEngine();
    initAdminDashboard();
    
    applyLocalization();
});