(function(){
  const AR=/[\u0600-\u06FF]/;
  const D={
"احجز الآن":"Book now","الموعد والدفع":"Time & payment","✨ حظك مضاعف في اللفة القادمة لأنك عميل دائم: خصم 20% بنسبة 50%، واستشوار مجاني 32%، وحلاقة مجانية 15%، والجائزة الكبرى 3%.":"✨ Double luck on your next spin as a regular: 20% off 50%, free blow-dry 32%, free haircut 15%, grand prize 3%.","المساعد الذكي":"Smart helper",
"هذه النسب أساسية، وتزيد فرصة الحلاقة المجانية والجائزة الكبرى كلما زاد عدد لفاتك دون ربحهما.":"These are base chances; the chance of the free haircut and the grand prize grows the more spins you make without winning them.",
"المكافأة اليومية":"Daily reward","هدية أسبوعية":"Weekly gift","من":"of","نقاط":"Points","الهدية الأسبوعية القادمة":"Next weekly gift",
"يوم متتالٍ":"day streak","مكافأة اليوم":"Today's reward","مكافأة الغد":"Tomorrow's reward","استلم المكافأة":"Claim reward","تم الاستلام ✓":"Claimed ✓","المكافأة التالية بعد":"Next reward in","حافظ على سلسلتك، متبقٍ":"Keep your streak, time left","مكافأة أسبوعية!":"Weekly reward!","تم الاستلام!":"Claimed!","اليوم":"Day","لاحقاً":"Later","حسناً":"OK",
"اختيار يوم آخر":"Pick another day","الموعد المختار":"Selected date",
"رجوع":"Back","سادة داكن":"Solid Dark",
"تخفيض مُفعَّل":"Discount active","استُخدم في طلب ✓":"Used in an order ✓",
"ينقص 5 جنيهات من:":"5 EGP off:","الأسعار الجديدة:":"New prices:","تختلف الخدمات المشمولة وأسعارها حسب نسبة الخصم، وتظهر عند تفعيل التخفيض.":"The covered services and their prices depend on the discount percentage, and are shown when you activate it.",
"مراسلة":"Message","تفعيل التخفيض":"Activate discount","مُفعَّل ✓ (إلغاء التفعيل)":"Active ✓ (tap to deactivate)","توجّه إلى خانة «جوائزي» وفعّل التخفيض ليظهر في قائمة الأسعار.":"Go to \"My prizes\" and activate the discount so it appears in the price list.","الذهاب إلى جوائزي":"Go to my prizes","أُلغي تفعيل التخفيض":"Discount deactivated","تم تفعيل التخفيض، وسيظهر في قائمة الأسعار.":"Discount activated; it now shows in the price list.","تعذّر تغيير حالة التخفيض":"Could not change the discount status","يُطبَّق التخفيض المُفعَّل على حلاقة الشعر الكلاسيك وتدريج الشعر 3D فقط.":"The active discount applies to the classic haircut and 3D fade only.",
"أنت":"You","الصالون":"Salon","رد على أنت":"Replying to you","رد على الصالون":"Replying to the salon","رد":"Reply","تعديل":"Edit","حذف لدي":"Delete for me","حذف للجميع":"Delete for everyone","تم حذف هذه الرسالة":"This message was deleted","معدّلة":"edited","تعديل الرسالة":"Edit message","انتهت مهلة الحذف للجميع":"The time to delete for everyone has passed","انتهت مهلة التعديل":"The time to edit has passed",
"صباحًا":"AM","مساءً":"PM","أُلغي تلقائياً":"Auto-cancelled","انقضى موعد حجزك بأكثر من ساعة دون حضور. يمكنك إرسال طلب جديد في أي وقت.":"Your booking time passed by more than an hour without arrival. You can send a new order any time.",
"💎 عجلة VIP":"💎 VIP wheel",
"طلب جديد":"New order","الخدمة":"Service","اختر اليوم":"Pick a day","اختر الوقت":"Pick a time","التالي":"Next","قيّم خدمتك":"Rate your service","اختر الخدمة التي حصلت عليها":"Choose the service you received","اكتب تعليقك (اختياري)":"Write a comment (optional)","إرسال التقييم":"Submit rating","لاحقاً":"Later","شكراً لتقييمك!":"Thanks for your rating!","اختر عدد النجوم.":"Please choose a star rating.","اختر الخدمة التي حصلت عليها.":"Please choose the service you received.","تعذّر إرسال التقييم، يرجى المحاولة مجدداً.":"Could not send the rating, please try again.","أدِر":"Spin",
"احجز موعدك":"Book your appointment","اختر خدمتك والموعد المناسب، وتتم مراجعة الطلب والرد عليه خلال 24 ساعة.":"Choose your service and a suitable time; your order is reviewed and answered within 24 hours.","(اختياري)":"(optional)","الموعد":"Appointment","أو اختر وقتاً آخر":"Or pick another time","اليوم":"Today","تثبيت التطبيق":"Install app",
"تعذّر التحقق الأمني، حاول مجدداً.":"Security check failed, please try again.","يرجى المحاولة لاحقاً":"Please try again later","نرد عليك في أقرب وقت":"We reply as soon as possible","الرقم:":"Number:","عرض":"View","الإصدار":"Version","العربية":"العربية","Mini Game":"Mini Game",
"ألعاب":"Games","أو":"or","إرسال":"Send","إرسال الطلب":"Send order","إرفاق صورة الإيصال":"Attach receipt photo","إضافة / تغيير الصورة":"Add / change photo","إعادة إرسال الرسالة":"Resend message","إعدادات الصوت":"Sound settings","إنشاء الحساب":"Create account","إيصال التحويل":"Transfer receipt","إيموجي":"Emoji",
"أوافق على استلام الرسائل والتأكيدات على بريدي الإلكتروني.":"I agree to receive messages and confirmations by email.",
"اضغط «احجز الآن» بجانب الخدمة لإضافتها إلى طلبك، وتتم مراجعة الطلب خلال 24 ساعة.":"Tap “Book now” next to a service to add it to your order. Orders are reviewed within 24 hours.",
"اكتب رسالتك...":"Type your message...","الأسعار":"Prices","الاسم":"Name","البريد الإلكتروني":"Email","التطبيق والجلسة":"App & session","الثيم":"Theme","الجوائز المتاحة":"Available prizes","الحلاقة":"Haircuts","الدخول اليومي":"Daily check-in","الطلب":"Order","العجلات":"Wheels","العجلة العادية":"Regular wheel","المتابعة باستخدام جوجل":"Continue with Google","المحادثة":"Chat","المكافآت":"Rewards","المهام":"Tasks","الموعد المفضل":"Preferred time",
"تتم مراجعة الطلب والرد عليه خلال 24 ساعة.":"Your order is reviewed and answered within 24 hours.","تثبيت التطبيق":"Install app","تجربة الصوت":"Test sound","تسجيل الخروج":"Sign out","تسجيل الدخول":"Sign in","تصفيف الشعر":"Hair styling","تعديل الحساب":"Edit account","تفعيل الأصوات":"Enable sounds",
"تم إيقاف المحادثة من قِبل الصالون. يمكنك التواصل معنا بزيارتنا.":"The chat has been disabled by the salon. You can reach us by visiting.","تم التأكيد":"Confirmed","جارٍ التحميل...":"Loading...","جوائزي":"My prizes","حذف الصورة":"Delete photo","حساب جديد":"New account","حسابي":"Account","حسناً":"OK",
"حظ مضاعف مفعّل للدوران القادم":"Double luck is active for your next spin","حفظ التعديلات":"Save changes","حوّل المبلغ إلى الرقم أعلاه ثم أرفق صورة إيصال التحويل.":"Transfer the amount to the number above, then attach the transfer receipt photo.","رصيدك":"Your balance","رقم فودافون كاش:":"Vodafone Cash number:","صالون THEBANGER":"THEBANGER Salon","صوت الفوز والخسارة":"Win & lose sounds","صوت دوران العجلة":"Wheel spin sound","طريقة الدفع":"Payment method","طلب حلاقة":"Haircut order","طلباتي":"My orders","عجلة الحظ":"Lucky wheel","فودافون كاش":"Vodafone Cash","قائمة الأسعار":"Price list","كاش بعد الحلاقة":"Cash after the haircut",
"كلمة المرور (6 أحرف على الأقل)":"Password (at least 6 characters)","لا يتم تأكيد الطلب بدون الإيصال.":"The order is not confirmed without the receipt.",
"لتثبيت التطبيق على هاتفك: في أندرويد اضغط «تثبيت التطبيق»، وفي آيفون اضغط زر المشاركة في Safari ثم «إضافة إلى الشاشة الرئيسية».":"To install the app on your phone: on Android tap “Install app”; on iPhone tap the Share button in Safari, then “Add to Home Screen”.",
"لم يتم تأكيد بريدك الإلكتروني بعد. يرجى فتح رسالة التأكيد (وتفقد مجلد الرسائل غير المرغوبة).":"Your email isn't confirmed yet. Please open the confirmation message (and check your spam folder).",
"متاح للرد · نرد عليك في أقرب وقت":"Available · We reply as soon as possible","مستوى الصوت":"Volume","ملاحظات (اختياري)":"Notes (optional)","مهام نقاط VIP":"VIP point tasks","نسخ الرقم":"Copy number","نسيت كلمة المرور؟":"Forgot your password?","نقاط VIP":"VIP points","نقاطي":"My points","نقاطك العادية":"Your regular points",
"يؤكد الحلاق إنجاز الخدمة بإدخال الرمز السري. تُحتسب خدمة واحدة في اليوم.":"The barber confirms the service. One service counts per day.","يُستخدم بريدك الإلكتروني لإرسال الإشعارات والتأكيدات.":"Your email is used to send notifications and confirmations.","★ عجلة VIP":"★ VIP wheel","عجلة VIP":"VIP wheel","اللغة / Language":"Language",
"(الجائزة الكبرى)":"(Grand prize)","(تم إرفاق الإيصال ✓)":"(receipt attached ✓)","(يُضاف سعر حلاقة الدقن عند الصالون)":"(the beard shave price is added at the salon)","+ حلاقة الدقن":"+ beard shave","· جاهز للدوران":"· ready to spin","افتقدناك منذ أكثر من شهر، ويسرّنا استقبالك.":"We've missed you for over a month — we'd love to see you.","جنيه":"EGP",
"ماكينة الحلاقة":"Hair clipper","اضغط باستمرار على الماكينة لتسمع صوتها الحقيقي، وقرّبها من رأس صديقك لمقلب ممتع.":"Press and hold the clipper to hear its real sound, and bring it near your friend's head for a fun prank.","تشغيل مستمر":"Keep running","للمزاح فقط. ارفع صوت جهازك للحصول على أفضل تجربة.":"Just for fun. Turn your volume up for the best experience.","كلاسيك":"Classic","برو":"Pro","ترمر":"Trimmer",
"لا توجد طلبات بعد.":"No orders yet.","السعر عند الصالون":"Price at the salon","بدون":"None","لا توجد جوائز بعد.":"No prizes yet.","حظ مضاعف":"Double luck","أريد تعديل طلبي":"I want to edit my order","أريد حجز موعد":"I want to book an appointment","هل يوجد خصم اليوم؟":"Is there a discount today?",
"أُرسل رابط استعادة كلمة المرور إلى بريدك":"A password reset link was sent to your email","أُعيد إرسال رسالة التأكيد":"Confirmation message resent","أُغلقت نافذة جوجل قبل إتمام الدخول.":"The Google window was closed before sign-in finished.","ابدأ المحادثة":"Start the conversation","اسأل عن موعد أو خدمة، وسيرد عليك الصالون قريباً":"Ask about an appointment or a service and the salon will reply soon",
"استشوار":"Blow-dry","استشوار بريميوم":"Premium blow-dry","استشوار عادي":"Regular blow-dry","استشوار مجاني":"Free blow-dry","استنفدت لفاتك المجانية":"You've used your free spins","الإجمالي:":"Total:","البريد أو كلمة المرور غير صحيحة.":"Incorrect email or password.","البريد الإلكتروني غير صحيح.":"Invalid email address.",
"التحقق بالهاتف يتطلب ترقية Firebase إلى خطة Blaze وتفعيل الفوترة.":"Phone verification requires upgrading Firebase to the Blaze plan.","الثيم الحالي:":"Current theme:","الجائزة صالحة لمدة 7 أيام من الآن وتُسلَّم في الصالون، وبعدها تنتهي صلاحيتها.":"This prize is valid for 7 days from now and is handed over at the salon; after that it expires.",
"اللفات المجانية بلا حد حالياً، وجوائزها صالحة 7 أيام.":"Free spins are currently unlimited; prizes are valid for 7 days.","المكونات: استشوار + كريم شمع":"Includes: blow-dry + wax cream","المكونات: استشوار ومكواة + سبراي مثبت + كريم شمع + صبغة ملء فراغات الشعر المؤقتة":"Includes: blow-dry & flat iron + holding spray + wax cream + temporary hair-fibre colour","الموعد:":"Appointment:","انتهت الصلاحية":"Expired","انتهت صلاحية الرمز، أعد الإرسال.":"The code expired, please resend.","بلا مهلة":"No deadline","تتابع":"Streak","تدريج الشعر 3D":"3D fade haircut","تسجيل الدخول اليومي":"Daily check-in",
"ستايلات حسب اختيارك":"Styles of your choice","سبب الرفض:":"Rejection reason:","سيتم الرد على طلبك خلال 24 ساعة.":"We'll reply to your order within 24 hours.","عجلة VIP بلا حد للفات، وجوائزها بلا مهلة.":"The VIP wheel has no spin limit and its prizes never expire.","عميل":"Customer","قيد المراجعة":"Under review","كلمة المرور ضعيفة، استخدم 6 أحرف على الأقل.":"Weak password, use at least 6 characters.","كلمة المرور يجب ألا تقل عن 6 أحرف.":"Password must be at least 6 characters.","لتدوير العجلة":"to spin the wheel","لديك رسالة جديدة من الصالون":"You have a new message from the salon","لم يحالفك الحظ هذه المرة.":"Better luck next time.","مبروك!":"Congratulations!","مجاني":"Free","مجانية":"Free","حاول":"Try","مجدداً":"again","حاول مجدداً":"Try again",
"محاولات كثيرة، يرجى المحاولة لاحقاً.":"Too many attempts, please try again later.","منع المتصفح نافذة جوجل، اسمح بالنوافذ المنبثقة.":"The browser blocked the Google window, please allow pop-ups.","نقاط أكثر، وحظ مضاعف في الدوران القادم على عجلة VIP":"More points, plus double luck on your next VIP wheel spin","هذا البريد مسجّل مسبقاً.":"This email is already registered.","هذا النطاق غير مضاف في Firebase (Authorized domains).":"This domain isn't added in Firebase (Authorized domains).","هذه الطريقة غير مفعّلة في Firebase (Authentication ثم Sign-in method).":"This method isn't enabled in Firebase (Authentication → Sign-in method).",
"يرجى إدخال الاسم.":"Please enter your name.","يرجى إدخال بريد إلكتروني صحيح.":"Please enter a valid email address.","يرجى إرفاق صورة إيصال التحويل لتأكيد الطلب.":"Please attach the transfer receipt photo to confirm the order.","يرجى اختيار خدمة واحدة على الأقل.":"Please choose at least one service.","يرجى اختيار موعد صحيح.":"Please choose a valid date.","يرجى التواصل مع الصالون لتحديد موعد آخر.":"Please contact the salon to arrange another time.","يرجى كتابة بريدك الإلكتروني أولاً.":"Please type your email first.","رقم الهاتف غير صحيح.":"Invalid phone number.","رمز التحقق غير صحيح.":"Invalid verification code.",
"تم إنشاء حسابك، وأرسلنا رسالة تأكيد إلى بريدك":"Your account was created and we sent a confirmation email","تم اختيار الخدمة، أكمل بيانات الطلب":"Service selected, complete the order details","تم استلام طلبك، وهو قيد المراجعة خلال 24 ساعة":"Your order was received and is under review within 24 hours","تم التسليم ✓":"Delivered ✓","تم تحديث الصورة":"Photo updated","تم تسجيل الدخول اليومي ✓":"Daily check-in done ✓","تم تغيير الثيم":"Theme changed","تم حفظ التعديلات":"Changes saved","تم نسخ الرقم":"Number copied","تمت الموافقة":"Approved","تمت الموافقة على طلبك. نتشرف بزيارتك.":"Your order was approved. We look forward to your visit.","تعذّر قبول الطلب":"Order couldn't be accepted",
"تُضاف بعد إتمام الخدمة في الصالون":"Added after the service is done at the salon","تُضاف نقاط VIP من الصالون بعد إتمام الخدمة، وتُحتسب خدمة واحدة في اليوم.":"VIP points are added by the salon after the service; one service counts per day.","جائزتك بلا مهلة، وتُسلَّم في الصالون في أي وقت.":"Your prize has no deadline and is handed over at the salon at any time.","جارٍ تحميل حسابك...":"Loading your account...","جرّب لفة أخرى.":"Try another spin.",
"حلاقة":"Haircut","حلاقة +":"Haircut +","حلاقة + استشوار في الزيارة نفسها":"Haircut + blow-dry in the same visit","حلاقة + استشوار مجاناً":"Free haircut + blow-dry","حلاقة دقن":"Beard shave","حلاقة دقن كاملة أو تدريج":"Full beard shave or fade","حلاقة شعر + دقن":"Haircut + beard","حلاقة شعر كلاسيك":"Classic haircut","حلاقة مجانية":"Free haircut","خصم 10%":"10% off","خصم 20%":"20% off","خصم 5%":"5% off","عادية":"Regular",
"تعذّر إرسال الرسالة، حاول مجدداً.":"Couldn't send the message, please try again.","تعذّر إرسال الطلب، يرجى المحاولة مجدداً.":"Couldn't send the order, please try again.","تعذّر الاتصال بالإنترنت.":"Couldn't connect to the internet.","تعذّر تدوير العجلة، حاول مجدداً.":"Couldn't spin the wheel, please try again.","تعذّر تسجيل الدخول اليومي، حاول مجدداً.":"Couldn't record the daily check-in, please try again.","تعذّر حفظ الصورة":"Couldn't save the photo","تعذّر الحفظ، حاول مجدداً.":"Couldn't save, please try again.","حاول لاحقاً":"Try later",
"تعذّر الوصول إلى قاعدة البيانات: قواعد Firestore غير منشورة أو غير صحيحة. افتح Firestore ثم Rules، والصق محتوى ملف القواعد، واضغط Publish، ثم حدّث الصفحة.":"Couldn't reach the database: Firestore rules are unpublished or invalid. Open Firestore → Rules, paste the rules file, press Publish, then refresh.",
"تنبيه: أنت تفتح الصفحة كملف من جهازك. لكي يعمل تسجيل الدخول والتأكيدات بشكل صحيح يجب رفع الموقع على الإنترنت (Netlify أو Firebase Hosting) وفتحه من الرابط.":"Notice: you're opening the page as a file from your device. For sign-in and confirmations to work, host the site online and open it from the link.",
"الجائزة":"Prize","النقاط":"Points","يوم":"day","استشوار +":"Blow-dry +",
"أهلاً بك، كيف أخدمك؟":"Welcome, how can I help you?","تم تأكيد حجزك ✅":"Your booking is confirmed ✅","الموعد غير متاح، اقترح وقتاً آخر":"That time isn't available, please suggest another","تمت إضافة النقاط إلى رصيدك":"The points were added to your balance","شكراً لزيارتك 🙏":"Thanks for visiting 🙏"
  };
  const keys=Object.keys(D).sort((a,b)=>b.length-a.length);
  const FULL=[
[/^تخفيض مُفعَّل: خصم (\d+)%$/,"Active discount: $1%"],
[/^الإجمالي: (\d+) جنيه \(بعد خصم (\d+)%\)$/,"Total: $1 EGP (after $2% discount)"],
[/^تحتاج إلى (\d+) من (النقاط|نقاط VIP)$/,(m,n,k)=>"Needs "+n+(k==="النقاط"?" points":" VIP points")],
   [/^يوم (\d+)$/,"Day $1"],
   [/^تتابع (\d+) يوم$/,"Streak: $1 days"],
   [/^تحتاج (\d+) نقطة (VIP )?لتدوير العجلة$/,(m,a,b)=>"You need "+a+" "+(b?"VIP ":"")+"points to spin"],
   [/^أدِر العجلة \(−(\d+) نقطة\)$/,"Spin the wheel (−$1 points)"],
   [/^اللفات المجانية المتاحة: (\d+) من (\d+)، وخصم مضمون خلال كل (\d+) لفات، وجوائزها صالحة 7 أيام\.$/,"Free spins available: $1 of $2. A discount is guaranteed every $3 spins, and prizes are valid for 7 days."],
   [/^تتجدد لفاتك المجانية بعد (\d+) يوماً\.$/,"Your free spins renew in $1 days."],
   [/^تم تسجيل دخولك اليوم\. نقاط الغد: (\d+) نقطة\.$/,"You've checked in today. Tomorrow's points: $1."],
   [/^نقاط اليوم: (\d+) نقطة\. تزداد النقاط يومياً حتى اليوم السابع ثم تبدأ الدورة من جديد، وتعود للبداية إذا انقطع دخولك ليوم\.$/,"Today's points: $1. Points grow daily up to day 7, then the cycle starts over; it also restarts if you miss a day."],
   [/^تمت إضافة (\d+) نقطة$/,"Added $1 points"],
   [/^متبقي (\d+) يوم و(\d+) ساعة$/,"Left: $1d $2h"],[/^متبقي (\d+) يوم$/,"Left: $1d"],[/^متبقي (\d+) ساعة$/,"Left: $1h"],
   [/^طلب #(\S+) – (.+)$/,(m,a,b)=>"Order #"+a+" – "+tr(b)],
   [/^تم قبول طلبك #(\S+) \((.+)\)\. الموعد: (.+)\. بانتظارك!$/,(m,a,b,c)=>"Your order #"+a+" ("+tr(b)+") has been accepted. Appointment: "+c+". We're waiting for you!"],
   [/^نعتذر، تعذّر قبول طلبك #(\S+)( – السبب: (.+?))?\. يمكنك اختيار موعد آخر\.$/,(m,a,b,c)=>"Sorry, we couldn't accept your order #"+a+(c?" – reason: "+c:"")+". You can choose another time."],
   [/^تمت إضافة (\d+) نقطة VIP إلى رصيدك بعد خدمة «(.+)»\. شكراً لزيارتك!$/,(m,a,b)=>a+" VIP points were added to your balance after “"+tr(b)+"”. Thank you for visiting!"],
   [/^تم تسليم جائزتك «(.+)»\. نتمنى لك يوماً سعيداً!$/,(m,a)=>"Your prize “"+tr(a)+"” has been delivered. Have a great day!"],
   [/^حدث خطأ \((.*)\)، يرجى المحاولة مجدداً\.$/,"An error occurred ($1), please try again."],
   [/^الثيم الحالي: (.+)$/,"Current theme: $1"]
  ];
  const PART=[[/(\d+) نقطة/g,"$1 points"]];
  function tr(s){
    const t=s.trim();if(!t||!AR.test(t))return s;
    const lead=s.slice(0,s.indexOf(t)),trail=s.slice(s.indexOf(t)+t.length);
    if(D[t]!==undefined)return lead+D[t]+trail;
    for(const [re,rep] of FULL){if(re.test(t))return lead+t.replace(re,rep)+trail}
    let r=t;PART.forEach(([re,rep])=>{r=r.replace(re,rep)});
    for(const k of keys){if(r.indexOf(k)>-1)r=r.split(k).join(D[k])}
    return lead+r+trail;
  }
  const SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,NOSCRIPT:1};
  const ATT=["placeholder","aria-label","title","alt"];
  const reg=new Set();let obs=null;
  const I18N=window.I18N={lang:"ar",onChange:null,tr};
  window.LOC=()=>I18N.lang==="en"?"en-US":"ar";
  const skipNode=n=>{const p=n.parentElement;return !p||SKIP[p.tagName]||p.closest(".bb:not(.sys),.cx-r:not(.sys) .cx-t,.cx-q span,.cx-bar span,.notr")};
  function doText(n){
    if(I18N.lang!=="en"||skipNode(n))return;
    const cur=n.data;if(!AR.test(cur))return;
    const en=tr(cur);if(en!==cur){n.__ar=cur;n.data=en;reg.add(n)}
  }
  function doEl(el){
    if(el.nodeType!==1)return;
    ATT.forEach(a=>{if(el.hasAttribute&&el.hasAttribute(a)){const v=el.getAttribute(a);if(AR.test(v)&&!el.closest(".notr")){const en=tr(v);if(en!==v){el.setAttribute("data-ar-"+a,v);el.setAttribute(a,en);reg.add(el)}}}});
  }
  function scan(root){
    if(root.nodeType===3){doText(root);return}
    if(root.nodeType!==1&&root.nodeType!==9)return;
    if(root.nodeType===1)doEl(root);
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);
    while(w.nextNode()){const n=w.currentNode;if(n.nodeType===3)doText(n);else doEl(n)}
  }
  function watch(){obs.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATT})}
  function start(){
    obs=new MutationObserver(ms=>{
      if(I18N.lang!=="en")return;
      obs.disconnect();
      ms.forEach(m=>{
        if(m.type==="characterData"){m.target.__ar=undefined;doText(m.target)}
        else if(m.type==="attributes"){doEl(m.target)}
        else m.addedNodes.forEach(n=>scan(n));
      });
      watch();
    });
    watch();
  }
  function revert(){
    if(obs)obs.disconnect();
    reg.forEach(n=>{
      if(n.nodeType===3){if(n.__ar!==undefined)n.data=n.__ar;n.__ar=undefined}
      else ATT.forEach(a=>{const v=n.getAttribute&&n.getAttribute("data-ar-"+a);if(v!=null){n.setAttribute(a,v);n.removeAttribute("data-ar-"+a)}});
    });
    reg.clear();if(obs)watch();
  }
  function paintToggles(){document.querySelectorAll("[data-l]").forEach(b=>b.classList.toggle("on",b.dataset.l===I18N.lang))}
  I18N.set=function(l,silent){
    if(l!=="en"&&l!=="ar")l="ar";
    const was=I18N.lang;I18N.lang=l;
    try{localStorage.setItem("tb-lang",l)}catch(e){}
    document.documentElement.lang=l;document.documentElement.dir=l==="en"?"ltr":"rtl";
    if(was!==l||!silent){
      if(l==="en"){if(obs)obs.disconnect();scan(document.body);if(obs)watch()}
      else revert();
    }
    paintToggles();
    if(!silent&&I18N.onChange)I18N.onChange(l);
  };
  function init(){
    start();
    document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-l]");if(b&&b.dataset.l)I18N.set(b.dataset.l)});
    let l="ar";try{l=localStorage.getItem("tb-lang")||"ar"}catch(e){}
    I18N.lang=l;document.documentElement.lang=l;document.documentElement.dir=l==="en"?"ltr":"rtl";
    if(l==="en")scan(document.body);
    paintToggles();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
