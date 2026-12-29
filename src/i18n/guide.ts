// Tekne kiralama rehberi (5 dil). Tablo services.ts'ten, kalkış noktaları options.ts'ten üretilir; burada yalnızca metin var.
import type { Locale } from "./locales";

export type Guide = {
  title: string;
  seoTitle: string;
  description: string;
  intro: string;
  link: string; // ana sayfa ve alt bilgideki bağlantı metni
  faqTitle: string; // hizmet sayfasındaki soru-cevap başlığı
  tableTitle: string;
  service: string;
  start: string; // tablodaki başlangıç saatleri sütunu
  chooseTitle: string;
  choose: { id: string; when: string }[]; // hangi durumda hangi hizmet
  piersTitle: string;
  piersText: string;
  bookTitle: string;
  bookSteps: string[];
  priceTitle: string;
  priceText: string;
};

export const guide: Record<Locale, Guide> = {
  tr: {
    title: "İstanbul'da tekne kiralama rehberi",
    seoTitle: "İstanbul'da Tekne Kiralama Rehberi: Süre, Kişi, Kalkış Noktaları",
    description: "Boğaz'da tekne kiralarken hangi turu seçmeli? Süreler, kişi sayıları, kalkış saatleri, iskeleler ve rezervasyon adımları tek sayfada.",
    intro: "İstanbul Boğazı'nda kaptanlı bir tekneyi saatlik ya da günlük kiralayabilir, kahvaltıdan gün batımına, Adalar'dan doğum gününe size uyan turu seçebilirsiniz. Süreleri, kişi sayılarını ve kalkış noktalarını bu sayfada topladık.",
    link: "Tekne kiralama rehberi",
    faqTitle: "Merak edilenler",
    tableTitle: "Süre, kişi sayısı ve kalkış saatleri",
    service: "Hizmet",
    start: "Başlangıç saatleri",
    chooseTitle: "Hangi turu seçmeli?",
    choose: [
      { id: "gun-batimi-turu", when: "Boğaz'ı ilk kez gezecekseniz, manzara için" },
      { id: "evlilik-teklifi", when: "İki kişilik, sürpriz bir an hazırlıyorsanız" },
      { id: "teknede-kahvalti", when: "Sabahı ailenizle sakin geçirmek istiyorsanız" },
      { id: "gece-mehtap-turu", when: "Akşam yemeği ve şehir ışıkları için" },
      { id: "adalar-turu", when: "Bütün günü denizde, yüzerek geçirmek için" },
      { id: "teknede-kutlama", when: "Doğum günü, kına ya da şirket kutlaması için" },
      { id: "yat-kiralama", when: "Rotayı ve süreyi kendiniz belirlemek istiyorsanız" },
      { id: "hiz-motoru-kiralama", when: "Vaktiniz azsa ya da karşıya hızlı geçecekseniz" },
    ],
    piersTitle: "Tekneler nereden kalkıyor?",
    piersText: "Boğaz'ın iki yakasından. Rezervasyonda size yakın olanı seçebilir ya da bize bırakabilirsiniz:",
    bookTitle: "Rezervasyon nasıl yapılıyor?",
    bookSteps: [
      "Hizmeti açın; takvimden gün, saat ve kişi sayısını seçin.",
      "Adınızı ve telefonunuzu bırakın. Bu aşamada ödeme alınmaz.",
      "Uygunluğu kontrol edip sizi arıyoruz; fiyatı ve kalkış noktasını birlikte netleştiriyoruz.",
      "Onaya kadar talebinizi ücretsiz değiştirebilir ya da iptal edebilirsiniz.",
    ],
    priceTitle: "Tekne kiralama fiyatı neye göre değişir?",
    priceText: "Tekneye, süreye, kişi sayısına ve yemek, süsleme, fotoğrafçı gibi ek hizmetlere göre değişir. Fiyatı ve ek hizmetlerin ücretini ödeme yapmadan önce size söylüyoruz.",
  },
  en: {
    title: "Guide to renting a boat in Istanbul",
    seoTitle: "Boat Rental in Istanbul: Durations, Group Sizes, Departure Points",
    description: "Which Bosphorus boat tour should you choose? Durations, group sizes, start times, piers and booking steps on one page.",
    intro: "On the Istanbul Bosphorus you can rent a boat with a captain by the hour or by the day, and choose the trip that suits you: breakfast, sunset, the Princes' Islands or a birthday. This page brings durations, group sizes and departure points together.",
    link: "Boat rental guide",
    faqTitle: "Good to know",
    tableTitle: "Duration, group size and start times",
    service: "Service",
    start: "Start times",
    chooseTitle: "Which tour should you choose?",
    choose: [
      { id: "gun-batimi-turu", when: "Your first time on the Bosphorus, for the views" },
      { id: "evlilik-teklifi", when: "Planning a surprise for two" },
      { id: "teknede-kahvalti", when: "A calm morning with the family" },
      { id: "gece-mehtap-turu", when: "Dinner and city lights" },
      { id: "adalar-turu", when: "A whole day at sea with swimming" },
      { id: "teknede-kutlama", when: "A birthday, henna night or company party" },
      { id: "yat-kiralama", when: "You want to set the route and duration yourself" },
      { id: "hiz-motoru-kiralama", when: "You are short of time or need a quick crossing" },
    ],
    piersTitle: "Where do the boats depart from?",
    piersText: "From both sides of the Bosphorus. Choose the pier closest to you when booking, or leave it to us:",
    bookTitle: "How does booking work?",
    bookSteps: [
      "Open the service and choose a day, time and number of guests on the calendar.",
      "Leave your name and phone number. No payment is taken at this stage.",
      "We check availability and call you to agree on the price and departure point.",
      "Until confirmation you can change or cancel your request free of charge.",
    ],
    priceTitle: "What does the price depend on?",
    priceText: "The boat, the duration, the group size and extras such as food, decoration or a photographer. We tell you the price, including extras, before you pay anything.",
  },
  ar: {
    title: "دليل استئجار القوارب في إسطنبول",
    seoTitle: "دليل استئجار القوارب في إسطنبول: المدة وعدد الأشخاص ونقاط الانطلاق",
    description: "أي جولة في البوسفور تختار؟ المدة وعدد الأشخاص ومواعيد الانطلاق والأرصفة وخطوات الحجز في صفحة واحدة.",
    intro: "يمكنك في مضيق البوسفور بإسطنبول استئجار قارب مع قبطان بالساعة أو باليوم، واختيار الجولة التي تناسبك: فطور أو غروب أو جزر الأميرات أو عيد ميلاد. جمعنا في هذه الصفحة المدة وعدد الأشخاص ونقاط الانطلاق.",
    link: "دليل استئجار القوارب",
    faqTitle: "أسئلة عن هذه الخدمة",
    tableTitle: "المدة وعدد الأشخاص ومواعيد البدء",
    service: "الخدمة",
    start: "مواعيد البدء",
    chooseTitle: "أي جولة تختار؟",
    choose: [
      { id: "gun-batimi-turu", when: "إذا كانت زيارتك الأولى للبوسفور ومن أجل المناظر" },
      { id: "evlilik-teklifi", when: "إذا كنت تحضّر مفاجأة لشخصين" },
      { id: "teknede-kahvalti", when: "لصباح هادئ مع العائلة" },
      { id: "gece-mehtap-turu", when: "للعشاء وأضواء المدينة" },
      { id: "adalar-turu", when: "ليوم كامل في البحر مع السباحة" },
      { id: "teknede-kutlama", when: "لعيد ميلاد أو ليلة حناء أو احتفال شركة" },
      { id: "yat-kiralama", when: "إذا أردت تحديد المسار والمدة بنفسك" },
      { id: "hiz-motoru-kiralama", when: "إذا كان وقتك ضيقاً أو أردت العبور بسرعة" },
    ],
    piersTitle: "من أين تنطلق القوارب؟",
    piersText: "من ضفتي البوسفور. اختر الرصيف الأقرب إليك عند الحجز أو اترك الاختيار لنا:",
    bookTitle: "كيف يتم الحجز؟",
    bookSteps: [
      "افتح صفحة الخدمة واختر اليوم والساعة وعدد الأشخاص من التقويم.",
      "اترك اسمك ورقم هاتفك. لا يتم الدفع في هذه المرحلة.",
      "نتأكد من التوفر ونتصل بك للاتفاق على السعر ونقطة الانطلاق.",
      "حتى التأكيد يمكنك تغيير طلبك أو إلغاؤه مجاناً.",
    ],
    priceTitle: "على ماذا يعتمد السعر؟",
    priceText: "على القارب والمدة وعدد الأشخاص والخدمات الإضافية مثل الطعام والزينة والمصور. ونبلغك بالسعر وتكلفة الإضافات قبل أن تدفع أي مبلغ.",
  },
  fr: {
    title: "Guide de la location de bateau à Istanbul",
    seoTitle: "Louer un bateau à Istanbul : durées, groupes, points de départ",
    description: "Quelle sortie choisir sur le Bosphore ? Durées, nombre de personnes, horaires, quais de départ et étapes de réservation sur une seule page.",
    intro: "Sur le Bosphore, à Istanbul, vous pouvez louer un bateau avec capitaine à l'heure ou à la journée et choisir la sortie qui vous convient : petit-déjeuner, coucher de soleil, îles des Princes ou anniversaire. Cette page réunit les durées, le nombre de personnes et les points de départ.",
    link: "Guide de location",
    faqTitle: "Bon à savoir",
    tableTitle: "Durée, nombre de personnes et horaires",
    service: "Service",
    start: "Heures de départ",
    chooseTitle: "Quelle sortie choisir ?",
    choose: [
      { id: "gun-batimi-turu", when: "Pour une première fois sur le Bosphore et pour la vue" },
      { id: "evlilik-teklifi", when: "Pour préparer une surprise à deux" },
      { id: "teknede-kahvalti", when: "Pour une matinée calme en famille" },
      { id: "gece-mehtap-turu", when: "Pour dîner parmi les lumières de la ville" },
      { id: "adalar-turu", when: "Pour une journée entière en mer avec baignade" },
      { id: "teknede-kutlama", when: "Pour un anniversaire, une soirée henné ou une fête d'entreprise" },
      { id: "yat-kiralama", when: "Pour décider vous-même de l'itinéraire et de la durée" },
      { id: "hiz-motoru-kiralama", when: "Si vous avez peu de temps ou voulez traverser vite" },
    ],
    piersTitle: "D'où partent les bateaux ?",
    piersText: "Des deux rives du Bosphore. Choisissez le quai le plus proche lors de la réservation, ou laissez-nous choisir :",
    bookTitle: "Comment réserver ?",
    bookSteps: [
      "Ouvrez le service et choisissez le jour, l'heure et le nombre de personnes sur le calendrier.",
      "Laissez votre nom et votre numéro. Aucun paiement n'est pris à ce stade.",
      "Nous vérifions la disponibilité et vous appelons pour convenir du prix et du point de départ.",
      "Jusqu'à la confirmation, vous pouvez modifier ou annuler gratuitement.",
    ],
    priceTitle: "De quoi dépend le prix ?",
    priceText: "Du bateau, de la durée, du nombre de personnes et des options comme le repas, la décoration ou le photographe. Le prix, options comprises, vous est donné avant tout paiement.",
  },
  it: {
    title: "Guida al noleggio barche a Istanbul",
    seoTitle: "Noleggiare una barca a Istanbul: durata, persone, partenze",
    description: "Quale tour scegliere sul Bosforo? Durata, numero di persone, orari, moli di partenza e passaggi per prenotare in una sola pagina.",
    intro: "Sul Bosforo, a Istanbul, puoi noleggiare una barca con capitano a ore o a giornata e scegliere l'uscita che fa per te: colazione, tramonto, Isole dei Principi o compleanno. In questa pagina trovi durate, numero di persone e punti di partenza.",
    link: "Guida al noleggio",
    faqTitle: "Buono a sapersi",
    tableTitle: "Durata, persone e orari",
    service: "Servizio",
    start: "Orari di inizio",
    chooseTitle: "Quale tour scegliere?",
    choose: [
      { id: "gun-batimi-turu", when: "Se è la tua prima volta sul Bosforo, per il panorama" },
      { id: "evlilik-teklifi", when: "Se prepari una sorpresa per due" },
      { id: "teknede-kahvalti", when: "Per una mattina tranquilla in famiglia" },
      { id: "gece-mehtap-turu", when: "Per cenare tra le luci della città" },
      { id: "adalar-turu", when: "Per un'intera giornata in mare con bagni" },
      { id: "teknede-kutlama", when: "Per un compleanno, una notte dell'henné o una festa aziendale" },
      { id: "yat-kiralama", when: "Se vuoi decidere tu percorso e durata" },
      { id: "hiz-motoru-kiralama", when: "Se hai poco tempo o devi attraversare in fretta" },
    ],
    piersTitle: "Da dove partono le barche?",
    piersText: "Da entrambe le sponde del Bosforo. Scegli il molo più vicino quando prenoti, oppure lascia fare a noi:",
    bookTitle: "Come si prenota?",
    bookSteps: [
      "Apri il servizio e scegli giorno, ora e numero di persone sul calendario.",
      "Lascia nome e numero di telefono. In questa fase non si paga nulla.",
      "Verifichiamo la disponibilità e ti chiamiamo per concordare prezzo e punto di partenza.",
      "Fino alla conferma puoi modificare o annullare gratuitamente.",
    ],
    priceTitle: "Da cosa dipende il prezzo?",
    priceText: "Dalla barca, dalla durata, dal numero di persone e dagli extra come cibo, decorazioni o fotografo. Ti diciamo il prezzo, extra compresi, prima di qualsiasi pagamento.",
  },
};
