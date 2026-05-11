
// --- 1. تحميل البيانات عند فتح الصفحة ---
window.onload = function() {
    // سحب بيانات المستخدم من الذاكرة (أو وضع قيم افتراضية)
    const savedUser = JSON.parse(localStorage.getItem('userProfile')) || { 
        name: "أمنية وجيه", 
        spec: "تكنولوجيا التعليم",
        pass: "123456" 
    };
    
    // تحديث واجهة الصفحة (الناف بار)
    updateUI(savedUser);

    // تحديث بيانات المودال (النافذة المنبثقة)
    document.getElementById('editName').value = savedUser.name;
    document.getElementById('editSpec').value = savedUser.spec;
    document.getElementById('editPass').value = savedUser.pass;

    // تشغيل الساعة الحية
    updateClock();
    setInterval(updateClock, 1000);
};

// وظيفة لتحديث الأسماء في الصفحة
function updateUI(user) {
    const nameElements = ['navUserName', 'modalName'];
    const initialsElements = ['userNameShort', 'modalInitials'];

    nameElements.forEach(id => {
        if(document.getElementById(id)) document.getElementById(id).innerText = user.name;
    });

    initialsElements.forEach(id => {
        if(document.getElementById(id)) document.getElementById(id).innerText = user.name.substring(0, 2);
    });
}

// وظيفة الساعة
// دالة تحديث الساعة
function updateClock() {
    const clockElement = document.getElementById('liveClock');
    if (clockElement) {
        // عرض الوقت بنظام 12 ساعة مع التاريخ باللغة العربية
        const options = { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit', 
            hour12: true 
        };
        clockElement.innerText = new Date().toLocaleTimeString('ar-EG', options);
    }
}

// استدعاء الدالة فوراً عند تحميل الصفحة لتجنب التأخير لمدة ثانية
updateClock();

// إعداد مؤقت لتحديث الساعة كل ثانية واحدة (1000 مللي ثانية)
setInterval(updateClock, 1000);
// --- 2. إدارة حساب المستخدم (المودال) ---

// 1. دالة فتح المودال وتوسيطه في الشاشة
window.openProfileModal = function() {
    const modal = document.getElementById('userProfileModal');
    if (modal) {
        modal.style.display = 'flex'; // استخدام flex لتوسيط المحتوى
        modal.style.alignItems = 'center';
        modal.style.justifyContent = 'center';
        
        const savedUser = JSON.parse(localStorage.getItem('userProfile')) || {};
        
        document.getElementById('editName').value = savedUser.name || "";
        document.getElementById('editSpec').value = savedUser.spec || "";
        document.getElementById('editPass').value = savedUser.pass || "";
    }
};

// 2. دالة حفظ التعديلات وتحديث صفحة تسجيل الدخول
window.saveProfileChanges = function() {
    const newName = document.getElementById('editName').value;
    const newSpec = document.getElementById('editSpec').value;
    const newPass = document.getElementById('editPass').value;

    if (!newName || !newSpec || !newPass) {
        alert("من فضلك أكمل كافة البيانات");
        return;
    }

    // جلب البيانات القديمة عشان نعرف الإيميل (المفتاح الأساسي عندك في الـ Login)
    const oldData = JSON.parse(localStorage.getItem('userProfile'));
    const userEmail = oldData.email;

    const updatedData = {
        ...oldData,
        name: newName,
        spec: newSpec,
        pass: newPass
    };

    // التحديث في أهم مكانين:
    // 1. تحديث بيانات الجلسة الحالية
    localStorage.setItem('userProfile', JSON.stringify(updatedData));
    // 2. تحديث البيانات الأساسية المرتبطة بالإيميل (عشان لما يسجل دخول المرة الجاية)
    localStorage.setItem(userEmail, JSON.stringify(updatedData));

    alert("✅ لقد تم الحفظ بنجاح! تم تحديث بياناتك في النظام.");
    
    // تحديث الواجهة فوراً (الاسم في الناف بار)
    if(document.getElementById('navUserName')) document.getElementById('navUserName').innerText = newName;
    
    closeProfileModal();
};

window.closeProfileModal = function() {
    document.getElementById('userProfileModal').style.display = 'none';
};



// --- 3. التنقل ومنطق الصفحة ---

function showRequestsGrid() {
    document.getElementById('dashboardGrid').style.display = 'none';
    document.getElementById('requestsGrid').style.display = 'grid';
    // إخفاء قائمة الإشعارات إذا كانت مفتوحة
    if(document.getElementById('notifMenu')) document.getElementById('notifMenu').style.display = 'none';
}

function backToDashboard() {
    document.getElementById('dashboardGrid').style.display = 'grid';
    document.getElementById('requestsGrid').style.display = 'none';
}

function toggleNotifs(e) {
    e.stopPropagation();
    const menu = document.getElementById('notifMenu');
    menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
}

// --- 4. تسجيل الخروج ---
window.confirmLogout = function() {
    // رسالة تأكيد احترافية
    const check = confirm("هل أنتِ متأكدة من تسجيل الخروج من نظام مخزني؟");
    
    if(check) {
        // (خطوة اختيارية للأمان) مسح بيانات المستخدم الحالي من المتصفح عند الخروج
        localStorage.removeItem('userProfile');
        
        // التوجه لصفحة تسجيل الدخول اللي اسمها index.html
        window.location.href = "index.html"; 
    }
};

// إغلاق القوائم عند الضغط في أي مكان خارجها
window.onclick = function(event) {
    const notifMenu = document.getElementById('notifMenu');
    if (notifMenu && notifMenu.style.display === 'block') {
        notifMenu.style.display = 'none';
    }
}
// فتح المودال بنعومة
function openProfileModal() {
    const modal = document.getElementById('profileModal');
    modal.style.display = 'flex';
    // تأخير بسيط عشان الأنميشن يشتغل
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

// إغلاق المودال
function closeProfileModal() {
    const modal = document.getElementById('profileModal');
    modal.classList.remove('active');
    // انتظار الأنميشن يخلص قبل ما نخفيه تماماً
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

// --- السر هنا: الإغلاق عند الضغط في أي مكان بالخلفية ---
window.addEventListener('click', function(event) {
    const modal = document.getElementById('profileModal');
    // لو المستخدم ضغط على الـ overlay نفسه (مش الكارت)
    if (event.target === modal) {
        closeProfileModal();
    }
});

// حفظ البيانات مع التحديث الفوري
function saveProfile() {
    // 1. سحب القيم من الحقول (تأكدي أن الـ IDs مطابقة للـ HTML عندك)
    const newName = document.getElementById('editName').value;
    const newSpec = document.getElementById('editSpec').value;
    const newPass = document.getElementById('editPass').value;

    // 2. التأكد من أن الحقول ليست فارغة
    if (newName.trim() === "") {
        alert("يرجى إدخال الاسم");
        return;
    }

    // 3. تحديث البيانات في Firebase أولاً (لضمان المزامنة)
    // نستخدم userId المخزن مسبقاً عند تسجيل الدخول
    if (window.userId) {
        firebase.database().ref('users/' + window.userId).update({
            name: newName,
            spec: newSpec,
            pass: newPass
        }).then(() => {
            // 4. بعد نجاح تحديث السيرفر، نقوم بالتحديث محلياً في LocalStorage
            const updatedUser = {
                name: newName,
                spec: newSpec,
                pass: newPass
            };
            localStorage.setItem('userProfile', JSON.stringify(updatedUser));

            // 5. تحديث جميع النصوص في الصفحة فوراً (UI Update)
            updateProfileUI(newName);

            // 6. رسالة نجاح وإغلاق المودال
            alert("تم حفظ التعديلات بنجاح في النظام ✨");
            closeProfileModal();
        }).catch((error) => {
            console.error("خطأ أثناء التحديث:", error);
            alert("حدث خطأ في الاتصال بالخادم، تم التحديث محلياً فقط.");
        });
    }
}

// دالة مساعدة لتحديث نصوص الصفحة (لفصل المنطق وجعل الكود أنظف)
function updateProfileUI(newName) {
    const elements = {
        'navUserName': newName,
        'modalName': newName,
        'userNameShort': newName.substring(0, 2),
        'modalInitials': newName.substring(0, 2)
    };

    for (let id in elements) {
        const el = document.getElementById(id);
        if (el) {
            el.innerText = elements[id];
        }
    }
}
// 1. دالة فتح صفحة الطلبات (تُستدعى عند الضغط على أي كرت من الكروت الثلاثة)
window.openRequestsPage = function(targetStatus, title) {
    const grid = document.getElementById('requestsGrid');
    const detailsPage = document.getElementById('detailsPage');
    const backBtn = document.getElementById('backButtonFixed');
    const detailsTitle = document.getElementById('detailsTitle');

    // إخفاء شبكة الكروت وإظهار صفحة القائمة والأيقونة العائمة
    if (grid) grid.style.display = 'none';
    if (detailsPage) detailsPage.style.display = 'block';
    if (backBtn) backBtn.style.display = 'flex'; // تفعيل أيقونة الرجوع أسفل اليسار
    
    if (detailsTitle) detailsTitle.innerText = title;

    // استدعاء دالة جلب البيانات من Firebase ورسمها
    renderOrdersList(targetStatus);
};

// 2. دالة الرجوع (تُخفي القائمة وتُظهر الكروت مرة أخرى)
window.closeDetailsPage = function() {
    const grid = document.getElementById('requestsGrid');
    const detailsPage = document.getElementById('detailsPage');
    const backBtn = document.getElementById('backButtonFixed');

    if (grid) grid.style.display = 'flex'; 
    if (detailsPage) detailsPage.style.display = 'none';
    if (backBtn) backBtn.style.display = 'none'; // إخفاء الأيقونة العائمة

    // مسح محتوى القائمة لضمان عدم التكرار عند الدخول مرة أخرى
    document.getElementById('detailsList').innerHTML = "";
};

// 3. الدالة الأساسية لجلب ورسم الطلبات بناءً على الحالة المختارة
function renderOrdersList(targetStatus) {
    const listContainer = document.getElementById('detailsList');
    if (!listContainer) return;

    // 1. عرض مؤشر التحميل
    listContainer.innerHTML = `
        <div style="text-align: center; padding: 50px;">
            <i class="fa-solid fa-spinner fa-spin fa-2x" style="color: #0984e3;"></i>
            <p style="margin-top:10px; color:#64748b;">جاري جلب الطلبات...</p>
        </div>`;

    // 2. الاتصال بـ Firebase (مراقبة لحظية)
    firebase.database().ref('allOrders').on('value', (snapshot) => {
        const data = snapshot.val();
        if (!data) {
            listContainer.innerHTML = "<p style='text-align:center; padding:100px; color:#94a3b8;'>لا توجد طلبات في النظام حالياً.</p>";
            return;
        }

        // تحويل البيانات لمصفوفة وعكسها (الأحدث يظهر أولاً)
        const ordersArray = Object.keys(data).map(key => ({ id: key, ...data[key] })).reverse();
        
        let htmlContent = '<div style="display: flex; flex-direction: column; gap: 20px; direction: rtl; padding-bottom: 100px;">';
        let count = 0;

        ordersArray.forEach((order) => {
            // التحقق من حالة الطلب (accepted / final_approved / final_rejected)
            if (order.status === targetStatus) {
                count++;

                // --- تحديد نوع الطلب (خردة أم عادي) ---
                const isScrap = order.type === 'scrap';
                
                // تحديد اللون (البرتقالي للخردة، والأزرق/الأخضر/الأحمر للطلبات العادية حسب الحالة)
                const statusColor = isScrap ? '#f39c12' : (targetStatus === 'accepted' ? '#0984e3' : (targetStatus === 'final_approved' ? '#22c55e' : '#ef4444'));
                
                const uName = order.senderName || "مستخدم";
                const uSpecialty = order.senderMajor || order.specialty || "تكنولوجيا التعليم";

                htmlContent += `
                <div class="request-item-card" style="background: #fff; padding: 25px; border-radius: 20px; border-right: 12px solid ${statusColor}; box-shadow: 0 10px 25px rgba(0,0,0,0.06); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px;">
                    
                    <div style="text-align: right; flex: 1; min-width: 280px;">
                        ${isScrap ? '<span style="background:#f39c12; color:white; padding:3px 10px; border-radius:8px; font-size:12px; font-weight:bold; margin-bottom:10px; display:inline-block;">📦 بلاغ عهدة تالفة (خردة)</span>' : ''}
                        
                        <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 12px;">
                            <div style="width: 50px; height: 50px; background: ${statusColor}; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.2rem;">
                                ${uName.substring(0,1)}
                            </div>
                            <div>
                                <h4 style="margin: 0; color: #1e293b; font-size: 18px;">${uName}</h4>
                                <small style="color: ${statusColor}; font-weight: bold;">🎓 ${uSpecialty}</small>
                            </div>
                        </div>

                        <div style="background: #f8fafc; padding: 15px; border-radius: 12px; border: 1px solid #edf2f7;">
                            <p style="margin: 0; color: #334155;"><strong>الأصناف:</strong> ${order.orderDetails || 'لا توجد تفاصيل'}</p>
                            
                            ${isScrap ? `
                                <p style="margin: 8px 0 0 0; color: #e74c3c; font-size: 14px;"><strong>سبب التلف:</strong> ${order.damageReason || 'غير محدد'}</p>
                                <p style="margin: 4px 0 0 0; color: #636e72; font-size: 13px;"><strong>تاريخ التلف:</strong> ${order.damageDate || 'غير مسجل'}</p>
                            ` : ''}
                            
                            <small style="color: #94a3b8; display: block; margin-top: 10px;"><i class="fa-regular fa-clock"></i> ${order.time || 'بدون وقت'}</small>
                        </div>
                    </div>

                    ${order.image ? `
                    <div style="text-align: center; min-width: 150px;">
                        <p style="font-size: 11px; color: #94a3b8; margin-bottom: 5px;">صورة المعاينة:</p>
                        <img src="${order.image}" style="width: 140px; height: 140px; object-fit: cover; border-radius: 12px; border: 3px solid #f1f2f6; cursor: pointer;" onclick="window.open(this.src)" title="اضغط لتكبير الصورة">
                    </div>` : ''}

                    <div style="display: flex; flex-direction: column; gap: 10px; min-width: 140px;">
                        ${targetStatus === 'accepted' ? `
                            <button onclick="finalDecision('${order.id}', 'final_approved')" style="background: #22c55e; color: white; border: none; padding: 12px; border-radius: 12px; cursor: pointer; font-weight: bold; display: flex; align-items: center; justify-content: center; gap: 8px;">
                                <i class="fa-solid fa-check"></i> اعتماد
                            </button>
                            <button onclick="finalDecision('${order.id}', 'final_rejected')" style="background: #ef4444; color: white; border: none; padding: 12px; border-radius: 12px; cursor: pointer; font-weight: bold; display: flex; align-items: center; justify-content: center; gap: 8px;">
                                <i class="fa-solid fa-x"></i> رفض
                            </button>
                        ` : `
                            <div style="text-align: center; font-weight: bold; color: ${statusColor}; font-size: 15px;">
                                ${targetStatus === 'final_approved' ? 'تم الاعتماد ✅' : 'تم الرفض ❌'}
                            </div>
                        `}
                    </div>
                </div>`;
            }
        });

        if (count === 0) {
            listContainer.innerHTML = `<p style="text-align:center; padding:100px; color:#94a3b8;">لا توجد طلبات حالياً في هذا القسم.</p>`;
        } else {
            listContainer.innerHTML = htmlContent + '</div>';
        }
    });
}

// 4. دالة اتخاذ القرار النهائي من قبل الرئيس
window.finalDecision = function(orderId, newStatus) {
    const msg = newStatus === 'final_approved' ? "هل أنتِ متأكدة من قبول هذا الطلب؟" : "هل أنتِ متأكدة من رفض هذا الطلب؟";
    if (confirm(msg)) {
        firebase.database().ref(`allOrders/${orderId}`).update({
            status: newStatus,
            decisionTimestamp: firebase.database.ServerValue.TIMESTAMP
        }).then(() => {
            console.log("تم تحديث حالة الطلب بنجاح ✅");
        });
    }
};
// دالة لمراقبة الإشعارات الجديدة
function listenForNotifications() {
    // جلب بيانات الرئيس المسجل حالياً
    const user = JSON.parse(localStorage.getItem('userProfile'));
    if (!user || !user.name) return;

    // الربط مع مجلد الإشعارات الخاص باسم هذا المستخدم
    const notifRef = window.ref(window.database, `notifications/${user.name}`);

    window.onValue(notifRef, (snapshot) => {
        const data = snapshot.val();
        const badge = document.querySelector('.badge'); // الدائرة الحمراء اللي فوق الجرس
        const notifList = document.getElementById('notifList');

        let unreadCount = 0;

        if (data) {
            if(notifList) notifList.innerHTML = ""; 
            const entries = Object.entries(data).reverse();

            entries.forEach(([key, notif]) => {
                if (!notif.isRead) unreadCount++;

                const item = document.createElement('div');
                item.className = "notif-item";
                item.style.padding = "10px";
                item.style.borderBottom = "1px solid #eee";
                item.style.background = notif.isRead ? 'transparent' : '#f0f9ff';

                item.innerHTML = `
                    <div style="font-size: 13px; font-weight: ${notif.isRead ? 'normal' : 'bold'}">${notif.message}</div>
                    <small style="color: #888;">${new Date(notif.timestamp).toLocaleTimeString('ar-EG')}</small>
                `;

                // تحويل الإشعار لمقروء عند الضغط
                item.onclick = () => {
                    window.update(window.ref(window.database, `notifications/${user.name}/${key}`), { isRead: true });
                };

                if(notifList) notifList.appendChild(item);
            });
        }

        // تحديث الرقم الأحمر (الـ Badge) فوق الجرس
        if(badge) {
            badge.innerText = unreadCount;
            badge.style.display = unreadCount > 0 ? 'flex' : 'none';
        }
    });
}
// 1. دالة اتخاذ القرار النهائي (الموافقة أو الرفض)
// 1. دالة اتخاذ القرار (المحسنة لضمان الربط اللحظي)
async function finalDecision(orderId, decision) {
    // 1. التأكد من أن Firebase v8 جاهز
    if (typeof firebase === 'undefined') {
        console.error("خطأ: مكتبة Firebase غير محملة");
        alert("❌ هناك مشكلة في النظام، يرجى تحديث الصفحة.");
        return;
    }

    const db = firebase.database();
    const orderRef = db.ref('allOrders/' + orderId);

    try {
        // 2. جلب بيانات الطلب باستخدام (.once) بتاع النسخة القديمة
        const snapshot = await orderRef.once('value');
        const orderData = snapshot.val();

        // التحقق من وجود بيانات الطلب واسم المرسل
        if (orderData && orderData.senderName) {
            const owner = orderData.senderName;

            // 3. الخطوة الأولى: تحديث حالة الطلب في allOrders
            await orderRef.update({
                status: decision,
                decisionTime: new Date().toLocaleString('ar-EG')
            });

            // 4. الخطوة الثانية: إرسال إشعار للمستخدم في مسار notifications
            // بنستخدم .push() عشان نعمل سجل جديد تحت اسم المستخدم
            const notifRef = db.ref('notifications/' + owner);
            
            await notifRef.push({
                message: decision === 'final_approved' 
                    ? `✅ وافق الرئيس على طلبك: (${orderData.orderDetails || 'طلب جديد'})` 
                    : `❌ تم رفض طلبك من قِبل الرئيس: (${orderData.orderDetails || 'طلب جديد'})`,
                timestamp: firebase.database.ServerValue.TIMESTAMP, // توقيت السيرفر الدقيق
                isRead: false,
                orderId: orderId
            });

            // 5. رسالة نجاح وتحديث الصفحة تلقائياً
            alert(decision === 'final_approved' ? "✅ تم الاعتماد بنجاح!" : "❌ تم الرفض بنجاح");
            
            // استدعاء دالة العرض مرة تانية عشان الطلب يختفي من قدام الرئيس بعد معالجته
            if (typeof showSentRequests === 'function') {
                showSentRequests();
            }

        } else {
            console.error("بيانات الطلب ناقصة: senderName غير موجود");
            alert("⚠️ عذراً، لا يمكن إرسال إشعار لأن اسم المرسل غير مسجل.");
        }
    } catch (error) {
        console.error("Firebase Error:", error);
        alert("❌ فشل الاتصال بقاعدة البيانات، تأكدي من الإنترنت أو صلاحيات Firebase.");
    }
}
// 1. قاعدة بيانات الأصناف مطابقة تماماً لأسماء الـ HTML المرسلة
// 1. قاعدة بيانات الأصناف مطابقة تماماً لأسماء الـ HTML
const allStores = {
    'financial': {
        path: 'inventory/financial',
        sections: {
            'القسم المالي والشهادات': [
                'طوابع خدمات تعليميه دراسات عليا', 'طوابع خدمات فنيه فئه 10 جنيهات', 
                'طوابع خدمات فنيه فئه 20 جنيها', 'ايفاده مؤمنه عربي للدبلومه', 
                'طوابع خدمات فنيه فئه 30 جنيها', 'شهادات مؤمنه للبكالريوس', 
                'شهادات خاصه بدورات الخدمه العامه', 'شهادات مؤمنه عربي للدبلومه', 
                'شهادات دوره مايو لسنه 2023 لدرجه البكالريوس', 'شهادات دوره اكتوبر للبكالريوس'
            ]
        }
    },
    'consumer': {
        // تم توحيد المسار هنا ليتطابق مع كود المستهلك
        path: 'inventory/consumer', 
        sections: {
            'الادوات المكتبيه': [
                'قلم جاف أحمر', 'قلم جاف أزرق', 'قلم جاف أسود', 'A4 ورق ', 'A3 ورق ', 
                'دوسية', 'أكلاسير', 'سولتيب', 'ظرف أصفر فلوسكاب', 'ظرف أبيض فلوسكاب', 
                ' قطر كبير ', ' 2015HP حبر طابعة   ', ' 1020HP حبر طابعة   ', 
                '  ملفات بلاستيك ', ' رول ماستير  '
            ],
            'ادوات النظافه': [
                'كلور 1 لتر', 'اكياس قمامه', ' ملمع اساس', ' ملمع زجاج', 
                ' ليفه بلاستيك', ' زعافه بلاستيك', ' مبيد  حشري', '  فوطه صفراء', 
                ' سائل مطهر قاتل للبكتيريا  ', '    معطر أرضيات    ', '      علب مناديل    ', 
                '    سلك ألمونيوم     ', '         مساحه  ', '         مقشه  ', '         جاروف  '
            ],
            'الشهادات والدهانات': [
                'لائحة الداخلية للدراسات العليا', 'شهادات مؤمنه عربي ماجستير', 
                'شهادات مؤمنه عربي دكتوراه', 'سجل جزاءات اعضاء هيئة التدريس', 
                'سجل حوادث', ' حسابات استماره 50 ع.ح', ' حسابات استماره 62 ع.ح', 
                ' رولات دهانات', ' جالون ورنيش زجاجي', 'صنفرة'
            ]
        }
    },
    'mostadeem': {
        path: 'permanentStock',
        sections: {
            'المواد المستديمه': [
                ' شاشات كمبيوتر  ', 'اله حاسبه  ', ' طابعات كمبيوتر ', ' طفايه حريق ', 
                'ابر ماكينه التركو  ', 'مايك', 'دولاب', 'مكاتب', ' مراوح سقف ', 
                'اعلام شعار الجمهوريه', ' اعلام شعار المحافظه ', '  شفاط   ', 
                ' كشاف ', ' مقاشات  ', ' سلم معدنى  '
            ],
            'قطع الغيار': [
                ' اطار كاوتش داخلى وخارجى ', 'بطاريه 80 امبير', ' فلتر هواء ', 
                '  فلتر غاز', '  قفل', '  طقم اوكر للباب', '  الواح كونتر ', 
                '  لمبه لد 60 ', '   جرس ', '     ماتور مروحه حائط    ', 
                '    لوحه مفاتيح كمبيوتر      ', '     كابل داتا شو     ', 
                '    طقم دوايا       ', '      مفتاح اوتوماتيك     ', '       شريط لحام    '
            ]
        }
    }
};

// دالة تنظيف المفاتيح (مطابقة تماماً للمستهلك لضمان الربط)
function fixKey(name) {
    if (!name) return "";
    return name.trim()
        .replace(/\s+/g, '_')       // استبدال المسافة بشرطة تحتية
        .replace(/[أإآ]/g, 'ا')      // توحيد الألف
        .replace(/[ة]/g, 'ه')       // توحيد الهاء والتاء المربوطة
        .replace(/[ى]/g, 'ي')       // توحيد الياء
        .replace(/[.#$\[\]]/g, ""); // حذف الرموز الممنوعة
}

function getDynamicColor(val) {
    if (val >= 75) return '#2ecc71'; 
    if (val >= 50) return '#3498db'; 
    if (val >= 25) return '#f1c40f'; 
    return '#e74c3c'; 
}

// --- وظائف العرض والتحديث اللحظي ---
window.openStoreData = function(storeId, title) {
    const store = allStores[storeId];
    if (!store) return;

    document.getElementById('fullDashboardView').style.display = 'none';
    document.getElementById('inventorySection').style.display = 'block';
    document.getElementById('currentStoreTitle').innerText = title;

    const tbody = document.getElementById('inventoryTableBody');
    
    // المراقبة اللحظية: أي سحب عند المستهلك سيظهر هنا فوراً
    firebase.database().ref(store.path).on('value', (snapshot) => {
        const cloudData = snapshot.val() || {};
        tbody.innerHTML = ''; 

for (const [sectionName, items] of Object.entries(store.sections)) {
            const hr = document.createElement('tr');
            hr.innerHTML = `<td colspan="4" style="background:#f8f9fa; padding:10px; text-align:right; font-weight:bold; color:#2c3e50; border-right:4px solid #3498db;">📂 ${sectionName}</td>`;
            tbody.appendChild(hr);

            // --- الخطوة السحرية: تنظيف بيانات الفايربيز قبل المقارنة ---
            const cleanCloudData = {};
            for (let cloudKey in cloudData) {
                cleanCloudData[fixKey(cloudKey)] = cloudData[cloudKey];
            }

            items.forEach((itemName) => {
                const key = fixKey(itemName); // تنظيف اسم الصنف في الجدول
                
                // جلب القيمة من البيانات النظيفة
                let val = 0;
                if (cleanCloudData[key]) {
                    const data = cleanCloudData[key];
                    val = (typeof data === 'object') ? (data.quantity || 0) : data;
                    console.log(`✅ تم ربط: ${itemName}`); 
                } else {
                    console.warn(`⚠️ صنف لم يظهر (رمادي/صفر): ${itemName} - المفتاح المتوقع: ${key}`);
                }

                const tr = document.createElement('tr');
                tr.style.cssText = "border-bottom: 1px solid #eee; height: 50px; background: white;";
                
                tr.innerHTML = `
                    <td style="padding-right:15px; text-align:right; font-size:14px;">${itemName}</td>
                    <td style="text-align:center;"><span style="color:${getDynamicColor(val)}; font-weight:bold;">${val}%</span></td>
                    <td style="text-align:center;">
                        <input type="number" id="inp-${key}" value="${val}" 
                               style="width:60px; text-align:center; border:1px solid #ddd; border-radius:4px; padding:4px;">
                    </td>
                    <td style="text-align:center;">
                        <button onclick="saveUpdate('${itemName}', '${store.path}', 'inp-${key}')" 
                                style="background:#2ecc71; color:white; border:none; padding:8px 12px; border-radius:5px; cursor:pointer; font-size:12px;">
                            <i class="fa-solid fa-check"></i> حفظ
                        </button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }
    });
};

window.saveUpdate = function(itemName, path, inputId) {
    const inputElement = document.getElementById(inputId);
    if (!inputElement) return;

    const newVal = parseInt(inputElement.value);

    // فحص سريع للقيمة
    if (isNaN(newVal)) {
        console.error("يرجى إدخال رقم صحيح");
        return;
    }

    const key = fixKey(itemName);
    const fullPath = `${path}/${key}`;

    // التحديث في صمت تام
    firebase.database().ref(fullPath).update({
        quantity: newVal,
        itemName: itemName,
        lastUpdated: firebase.database.ServerValue.TIMESTAMP
    })
    .then(() => {
        // بنطبع في الكونسول بس عشان نتأكد إن الربط شغال ✅
        console.log(`✅ تم تحديث [${itemName}] بنجاح في قاعدة البيانات.`);
    })
    .catch((error) => {
        console.error("❌ فشل التحديث في فايربيز:", error.message);
    });
};

window.showDashboard = () => { document.getElementById('fullDashboardView').style.display = 'block'; };
window.closeDashboard = () => { document.getElementById('fullDashboardView').style.display = 'none'; };
window.backToDashboard = () => {
    document.getElementById('inventorySection').style.display = 'none';
    document.getElementById('fullDashboardView').style.display = 'block';
};

// دالة فتح الصفحة
function showChatPage() {
    // إخفاء الكروت الرئيسية
    const grid = document.getElementById('dashboardGrid');
    if (grid) grid.style.display = 'none';

    // إخفاء كل الأقسام التي تحمل كلاس content-section
    document.querySelectorAll('.content-section').forEach(sec => sec.style.display = 'none');

    // إظهار قسم الدردشة
    document.getElementById('chatPage').style.display = 'block';
    
    // تحميل المستخدمين
    loadUsersToAdminSidebar();
}

// تحميل قائمة الأشخاص من الفايربيس
function loadUsersToAdminSidebar() {
    const listContainer = document.getElementById('adminUsersList');
    db.ref('chats').on('value', (snapshot) => {
        listContainer.innerHTML = "";
        snapshot.forEach((userSnap) => {
            const name = userSnap.key;
            const div = document.createElement('div');
            div.style.cssText = "padding: 15px; border-bottom: 1px solid #f1f5f9; cursor: pointer; transition: 0.3s; display: flex; align-items: center; gap: 10px;";
            div.innerHTML = `<i class="fa-solid fa-user-circle"></i> <span>${name}</span>`;
            
            // عند الضغط على اسم الشخص
            div.onclick = () => {
                // تلوين العنصر المختار
                document.querySelectorAll('#adminUsersList div').forEach(d => d.style.background = "transparent");
                div.style.background = "#eef2ff";
                openUserConversation(name);
            };
            listContainer.appendChild(div);
        });
    });
}

// فتح المحادثة الخاصة بالمستخدم المختار
function openUserConversation(userName) {
    selectedChatUser = userName;
    
    // إظهار العناصر المخفية
    document.getElementById('activeChatHeader').style.display = 'block';
    document.getElementById('adminChatInputArea').style.display = 'flex';
    document.getElementById('emptyChatHint').style.display = 'none';
    document.getElementById('targetUserName').innerText = userName;

    // جلب الرسائل لحظياً (Real-time)
    db.ref('chats/' + userName).on('value', (snapshot) => {
        const body = document.getElementById('adminChatBody');
        body.innerHTML = "";
        snapshot.forEach((msgSnap) => {
            const data = msgSnap.val();
            const isAdmin = (data.sender === "Admin");
            
            const msgDiv = document.createElement('div');
            // تنسيق الرسالة (إدمن يمين، مستخدم يسار)
            msgDiv.style.cssText = `
                max-width: 70%; padding: 10px 15px; border-radius: 15px; font-size: 14px;
                ${isAdmin ? 
                    'align-self: flex-start; background: #1e3c72; color: white; border-radius: 15px 15px 15px 2px;' : 
                    'align-self: flex-end; background: white; color: #333; border-radius: 15px 15px 2px 15px; box-shadow: 0 2px 5px rgba(0,0,0,0.05);'}
            `;
            msgDiv.innerText = data.message;
            body.appendChild(msgDiv);
        });
        body.scrollTop = body.scrollHeight; // النزول لآخر رسالة
    });
}

// دالة إرسال رد الإدمن
function sendAdminMessage() {
    const input = document.getElementById('adminReplyText');
    const msg = input.value.trim();

    if (selectedChatUser && msg !== "") {
        db.ref('chats/' + selectedChatUser).push({
            sender: "Admin",
            message: msg,
            timestamp: firebase.database.ServerValue.TIMESTAMP
        });
        input.value = ""; // مسح الحقل بعد الإرسال
    }
}
// دالة فتح صفحة الدردشة
function showChatPage() {
    // 1. إخفاء الشبكة الرئيسية للكروت
    const grid = document.getElementById('dashboardGrid');
    if (grid) grid.style.display = 'none';

    // 2. إظهار قسم الدردشة
    const chatPage = document.getElementById('chatPage');
    if (chatPage) {
        chatPage.style.display = 'block';
        
        // 3. مسح القائمة القديمة وتنبيه المستخدم بالجلب
        const listContainer = document.getElementById('adminUsersList');
        listContainer.innerHTML = "<p style='padding:20px; font-size:12px; color:blue;'>جاري فحص الرسائل في فايربيس...</p>";

        // 4. جلب البيانات من فايربيس
        fetchChatsFromFirebase();
    }
}

function fetchChatsFromFirebase() {
    const listContainer = document.getElementById('adminUsersList');
    
    // تأكدي أن المسار في فايربيس هو 'chats'
    firebase.database().ref('chats').on('value', (snapshot) => {
        listContainer.innerHTML = ""; // مسح رسالة التحميل

        if (snapshot.exists()) {
            snapshot.forEach((userSnap) => {
                const userName = userSnap.key; // اسم الشخص (زي أمنية مثلاً)
                
                const userDiv = document.createElement('div');
                userDiv.style.cssText = "padding:15px; border-bottom:1px solid #eee; cursor:pointer; background:white; transition:0.3s;";
                userDiv.innerHTML = `<i class="fa-solid fa-user-circle"></i> <strong>${userName}</strong>`;
                
                // تأثير عند مرور الماوس
                userDiv.onmouseover = () => userDiv.style.background = "#f0f7ff";
                userDiv.onmouseout = () => userDiv.style.background = "white";
                
                // عند الضغط يفتح المحادثة (تقدري تضيفي دالة التفاصيل هنا)
                userDiv.onclick = () => alert("فتح محادثة: " + userName);

                listContainer.appendChild(userDiv);
            });
        } else {
            // لو مفيش بيانات خالص في الفايربيس
            listContainer.innerHTML = `
                <div style="text-align:center; padding:20px; color:#666;">
                    <i class="fa-solid fa-folder-open fa-2x"></i>
                    <p>لا توجد رسائل حالياً في قاعدة البيانات</p>
                </div>`;
        }
    });
}

// دالة العودة للرئيسية
function backToHome() {
    document.getElementById('chatPage').style.display = 'none';
    document.getElementById('dashboardGrid').style.display = 'grid';
}
let currentChatUser = null;

// دالة فتح صفحة الدردشة الكاملة
function showChatPage() {
    document.getElementById('fullChatView').style.display = 'block';
    document.body.style.overflow = 'hidden'; // منع السكرول في الخلفية
    loadChatUsers();
}

// دالة إغلاق صفحة الدردشة
function closeChatView() {
    document.getElementById('fullChatView').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// جلب المستخدمين من فايربيس
function loadChatUsers() {
    const list = document.getElementById('adminUsersList');
    db.ref('chats').on('value', (snapshot) => {
        list.innerHTML = '<div style="padding: 15px; border-bottom: 1px solid #eee; font-weight: bold; color: #1e3c72; text-align: center;">المحادثات الواردة</div>';
        snapshot.forEach(userSnap => {
            const name = userSnap.key;
            const item = document.createElement('div');
            item.style.cssText = "padding: 15px; border-bottom: 1px solid #f9f9f9; cursor: pointer; transition: 0.3s;";
            item.innerHTML = `<i class="fa-solid fa-user-circle"></i> ${name}`;
            item.onclick = () => openUserChat(name, item);
            list.appendChild(item);
        });
    });
}

// فتح محادثة محددة
function openUserChat(name, el) {
    currentChatUser = name;
    document.getElementById('activeChatUserHeader').style.display = 'block';
    document.getElementById('chatInputArea').style.display = 'flex';
    document.getElementById('currentChattingWith').innerText = name;

    db.ref('chats/' + name).on('value', (snapshot) => {
        const body = document.getElementById('adminChatBody');
        body.innerHTML = "";
        snapshot.forEach(msgSnap => {
            const data = msgSnap.val();
            const msgDiv = document.createElement('div');
            const isAdmin = data.sender === "Admin";
            msgDiv.style.cssText = `max-width: 70%; padding: 10px; border-radius: 10px; font-size: 14px; ${isAdmin ? 'align-self: flex-start; background: #1e3c72; color: white;' : 'align-self: flex-end; background: #e9ecef; color: #333;'}`;
            msgDiv.innerText = data.message;
            body.appendChild(msgDiv);
        });
        body.scrollTop = body.scrollHeight;
    });
}

// إرسال الرد
function sendAdminReply() {
    const input = document.getElementById('adminReplyInput');
    if (currentChatUser && input.value.trim() !== "") {
        db.ref('chats/' + currentChatUser).push({
            sender: "Admin",
            message: input.value,
            timestamp: firebase.database.ServerValue.TIMESTAMP
        });
        input.value = "";
    }
}
// المتغيرات العالمية للدردشة
let selectedUserForChat = null;
const database = firebase.database();

// 1. دالة جلب قائمة المستخدمين الذين أرسلوا رسائل
function loadChatUsers() {
    const listContainer = document.getElementById('adminUsersList');
    
    // مراقبة مسار المحادثات
    database.ref('chats').on('value', (snapshot) => {
        // مسح القائمة الحالية قبل إعادة البناء
        listContainer.innerHTML = '<div style="padding:15px; font-weight:bold; color:#1e3c72; border-bottom:2px solid #eee; text-align:center; background:#fff;">المحادثات الأخيرة</div>';
        
        let usersData = [];

        // 1. تجميع المستخدمين وبيانات آخر رسالة لكل واحد
        snapshot.forEach((userSnap) => {
            const userData = userSnap.val();
            const messagesKeys = Object.keys(userData);
            const lastKey = messagesKeys[messagesKeys.length - 1]; // مفتاح آخر رسالة
            const lastMsgData = userData[lastKey];

            usersData.push({
                name: userSnap.key,
                lastMessage: lastMsgData.message,
                timestamp: lastMsgData.timestamp || 0,
                sender: lastMsgData.sender
            });
        });

        // 2. الترتيب: الأحدث (صاحب أكبر Timestamp) يكون في الأول
        usersData.sort((a, b) => b.timestamp - a.timestamp);

        // 3. عرض المستخدمين في القائمة
        usersData.forEach((user) => {
            const userItem = document.createElement('div');
            // تصميم الكارت الصغير لكل مستخدم في القائمة
            userItem.style.cssText = `
                padding: 12px 15px;
                border-bottom: 1px solid #f0f0f0;
                cursor: pointer;
                transition: 0.2s;
                background: ${user.sender !== "Admin" ? "#fdf9f0" : "#fff"}; 
                border-right: ${user.sender !== "Admin" ? "4px solid #ff9800" : "4px solid transparent"};
            `;

            userItem.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                    <strong style="color:#1e3c72; font-size:14px;">${user.name}</strong>
                    <span style="font-size:10px; color:#888;">${formatTime(user.timestamp)}</span>
                </div>
                <div style="font-size:12px; color:#666; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                    ${user.sender === "Admin" ? "أنت: " : ""}${user.lastMessage}
                </div>
            `;

            userItem.onclick = () => openSpecificChat(user.name, userItem);
            listContainer.appendChild(userItem);
        });
    });
}

// دالة مساعدة لتنسيق الوقت
function formatTime(ts) {
    if (!ts) return "";
    const date = new Date(ts);
    return date.getHours() + ":" + String(date.getMinutes()).padStart(2, '0');
}

// 2. دالة فتح محادثة مستخدم معين وعرض رسائله
function openSpecificChat(userName, element) {
    selectedUserForChat = userName;
    
    // تمييز المستخدم المختار
    document.querySelectorAll('#adminUsersList > div').forEach(el => el.style.borderRight = "none");
    element.style.borderRight = "5px solid #1e3c72";

    document.getElementById('activeChatUserHeader').style.display = 'block';
    document.getElementById('currentChattingWith').innerText = userName;
    document.getElementById('chatInputArea').style.display = 'flex';

    database.ref('chats/' + userName).on('value', (snapshot) => {
        const chatBody = document.getElementById('adminChatBody');
        chatBody.innerHTML = ""; 

        snapshot.forEach((msgSnap) => {
            const msgData = msgSnap.val();
            const isAdmin = msgData.sender === "Admin";
            
            // تحويل التوقيت لتنسيق مقروء (ساعة:دقيقة)
            const msgTime = msgData.timestamp ? new Date(msgData.timestamp).toLocaleTimeString('ar-EG', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            }) : "";

            const msgDiv = document.createElement('div');
            msgDiv.style.cssText = `
                max-width: 75%;
                padding: 8px 12px;
                margin: 5px 0;
                border-radius: 12px;
                font-size: 14px;
                position: relative;
                display: flex;
                flex-direction: column;
                ${isAdmin ? 
                    'align-self: flex-start; background: #1e3c72; color: white; border-bottom-right-radius: 2px;' : 
                    'align-self: flex-end; background: #e9ecef; color: #333; border-bottom-left-radius: 2px;'}
            `;

            // إضافة نص الرسالة وتحته الوقت بخط صغير
            msgDiv.innerHTML = `
                <span>${msgData.message}</span>
                <span style="font-size: 9px; margin-top: 4px; align-self: flex-end; opacity: 0.7;">
                    ${msgTime}
                </span>
            `;
            
            chatBody.appendChild(msgDiv);
        });
        chatBody.scrollTop = chatBody.scrollHeight;
    });
}
// 3. دالة رد الرئيس على المستخدم
function sendAdminReply() {
    const input = document.getElementById('adminReplyInput');
    if (selectedUserForChat && input.value.trim() !== "") {
        database.ref('chats/' + selectedUserForChat).push({
            sender: "Admin",
            message: input.value,
            // استخدام توقيت الفايربيس الرسمي
            timestamp: firebase.database.ServerValue.TIMESTAMP 
        });
        input.value = "";
    }
}
// الدالة دي بتحول " شاشات كمبيوتر  " إلى "شاشات_كمبيوتر" 
// وبتحول "شاشات_كمبيوتر" إلى "شاشات_كمبيوتر" عشان الكل يشوف نفس الحاجة
function cleanKey(name) {
    if (!name) return "";
    return name.trim()
               .replace(/\s+/g, '_') // استبدال أي مسافات بأندر سكور
               .replace(/[.#$\[\]]/g, ""); // حذف الرموز اللي الفايربيز بيمنعها
}
