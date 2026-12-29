// Her hizmetin kendi soru-cevapları (5 dil). Sayfada görünür, FAQPage yapısal verisine ve llms.txt'ye de buradan gider.
// Anahtar: services.ts içindeki id. Buradaki süre, saat ve kişi bilgileri services.ts ile aynı kalmalı.
import type { Locale } from "@/i18n/locales";

export type QA = [question: string, answer: string];

export const serviceFaq: Record<string, Record<Locale, QA[]>> = {
  "evlilik-teklifi": {
    tr: [
      ["Teknede evlilik teklifine neler dahil?", "Size özel tekne ve kaptan, balon ve çiçek süsleme, pasta ve içecek dahil. Fotoğrafçı ve müzisyeni isterseniz ekliyoruz."],
      ["Teklif ne kadar sürüyor, hangi saatte yapılabilir?", "Tur yaklaşık 2 saat sürüyor. Öğleden önce, akşamüstü ya da gece ışıklarında; takvimden size uyan saati seçebilirsiniz."],
      ["Teknede bizden başka misafir olur mu?", "Hayır, tekne yalnızca size ayrılır. İsterseniz ailenizi ve arkadaşlarınızı da çağırabilirsiniz; toplam 10 kişiye kadar uygun."],
    ],
    en: [
      ["What is included in a marriage proposal on a boat?", "A private boat with captain, balloon and flower decoration, cake and drinks. A photographer and a musician can be added if you wish."],
      ["How long does it take and what time can we go?", "The cruise lasts about 2 hours. You can choose a slot before noon, in the late afternoon or at night among the city lights."],
      ["Will there be other guests on the boat?", "No, the boat is reserved for you alone. You can invite family and friends too, up to 10 guests in total."],
    ],
    ar: [
      ["ماذا يشمل طلب الزواج على متن القارب؟", "قارب خاص مع قبطان، وزينة بالبالونات والزهور، وكعكة ومشروبات. ويمكن إضافة مصور وموسيقي حسب الرغبة."],
      ["كم تستغرق الجولة وفي أي وقت يمكن القيام بها؟", "تستغرق الجولة نحو ساعتين. يمكنك اختيار موعد قبل الظهر أو قبيل الغروب أو ليلاً بين أضواء المدينة."],
      ["هل يكون معنا ضيوف آخرون على القارب؟", "لا، القارب محجوز لكما وحدكما. ويمكنكما دعوة العائلة والأصدقاء حتى ١٠ أشخاص في المجموع."],
    ],
    fr: [
      ["Que comprend la demande en mariage en bateau ?", "Un bateau privé avec capitaine, la décoration de ballons et de fleurs, le gâteau et les boissons. Un photographe et un musicien peuvent être ajoutés."],
      ["Combien de temps dure la sortie et à quelle heure ?", "La sortie dure environ 2 heures. Vous pouvez choisir un créneau avant midi, en fin d'après-midi ou de nuit, parmi les lumières de la ville."],
      ["Y aura-t-il d'autres passagers à bord ?", "Non, le bateau vous est réservé. Vous pouvez aussi inviter votre famille et vos amis, jusqu'à 10 personnes au total."],
    ],
    it: [
      ["Cosa comprende la proposta di matrimonio in barca?", "Barca privata con capitano, decorazione con palloncini e fiori, torta e bevande. Se vuoi, aggiungiamo un fotografo e un musicista."],
      ["Quanto dura e a che ora si può fare?", "L'uscita dura circa 2 ore. Puoi scegliere un orario prima di mezzogiorno, nel tardo pomeriggio o di notte, tra le luci della città."],
      ["Ci saranno altri ospiti a bordo?", "No, la barca è riservata a voi. Potete invitare anche parenti e amici, fino a 10 persone in tutto."],
    ],
  },
  "teknede-kahvalti": {
    tr: [
      ["Teknede kahvaltı turu ne kadar sürüyor?", "Yaklaşık 3 saat sürüyor. Sabah 08:00, 09:00 ya da 10:00'da yola çıkabilirsiniz."],
      ["Kahvaltıda neler var?", "Serpme kahvaltı ve sınırsız çay dahil. Doğum günü gibi bir gün kutluyorsanız pasta ve süsleme de ekletebilirsiniz."],
      ["Tekneyi başka misafirlerle paylaşıyor muyuz?", "Hayır, tekne tamamen size ayrılıyor. 2 kişiyle de 20 kişilik bir grupla da gelebilirsiniz."],
    ],
    en: [
      ["How long is the Bosphorus breakfast cruise?", "About 3 hours. You can set off at 08:00, 09:00 or 10:00 in the morning."],
      ["What is served for breakfast?", "A full Turkish breakfast spread with unlimited tea. If you are celebrating something, you can also add a cake and decoration."],
      ["Do we share the boat with other guests?", "No, the boat is yours alone, whether you are 2 people or a group of 20."],
    ],
    ar: [
      ["كم تستغرق جولة الفطور في البوسفور؟", "نحو ثلاث ساعات. يمكنكم الانطلاق صباحاً في الثامنة أو التاسعة أو العاشرة."],
      ["ماذا يُقدَّم في الفطور؟", "فطور تركي كامل مع شاي غير محدود. وإذا كنتم تحتفلون بمناسبة فيمكن إضافة كعكة وزينة."],
      ["هل نتشارك القارب مع ضيوف آخرين؟", "لا، القارب لكم وحدكم، سواء كنتم شخصين أو مجموعة من ٢٠ شخصاً."],
    ],
    fr: [
      ["Combien de temps dure le petit-déjeuner sur le Bosphore ?", "Environ 3 heures. Le départ se fait le matin à 8 h, 9 h ou 10 h."],
      ["Que sert-on au petit-déjeuner ?", "Un petit-déjeuner turc complet avec thé à volonté. Pour une fête, vous pouvez ajouter un gâteau et une décoration."],
      ["Partage-t-on le bateau avec d'autres passagers ?", "Non, le bateau est rien qu'à vous, que vous soyez 2 ou un groupe de 20 personnes."],
    ],
    it: [
      ["Quanto dura la colazione in barca sul Bosforo?", "Circa 3 ore. Si parte la mattina alle 8:00, alle 9:00 o alle 10:00."],
      ["Cosa si mangia a colazione?", "Una colazione turca completa con tè illimitato. Se festeggi qualcosa, puoi aggiungere torta e decorazioni."],
      ["Dividiamo la barca con altri ospiti?", "No, la barca è tutta per voi, che siate in 2 o un gruppo di 20."],
    ],
  },
  "gece-mehtap-turu": {
    tr: [
      ["Gece Boğaz turu saat kaçta başlıyor?", "19:00 ile 22:00 arasında bir kalkış saati seçebilirsiniz. Tur en az 2 saat; isterseniz 3 ya da 4 saate uzatabilirsiniz."],
      ["Akşam yemeği dahil mi?", "Yemek isteğe bağlı. Akşam yemeği ya da meze ekletebilir, yalnızca içecekle de çıkabilirsiniz. Fiyatını onaydan önce söylüyoruz."],
      ["Kaç kişi katılabilir?", "2 kişiden 30 kişiye kadar. Tekne yalnızca sizin grubunuza ayrılır."],
    ],
    en: [
      ["What time does the Bosphorus night cruise start?", "You can choose a departure between 19:00 and 22:00. The cruise is at least 2 hours and can be extended to 3 or 4."],
      ["Is dinner included?", "Dinner is optional. You can add dinner or meze, or go with drinks only. We tell you the price before you confirm."],
      ["How many people can join?", "From 2 up to 30 guests. The boat is reserved for your group only."],
    ],
    ar: [
      ["متى تبدأ الجولة الليلية في البوسفور؟", "يمكنك اختيار موعد انطلاق بين السابعة والعاشرة مساءً. مدة الجولة ساعتان على الأقل ويمكن تمديدها إلى ثلاث أو أربع ساعات."],
      ["هل العشاء مشمول؟", "العشاء اختياري. يمكنك إضافة عشاء أو مقبلات، أو الاكتفاء بالمشروبات. ونبلغك بالسعر قبل التأكيد."],
      ["كم عدد الأشخاص الممكن؟", "من شخصين حتى ٣٠ شخصاً. القارب مخصص لمجموعتك فقط."],
    ],
    fr: [
      ["À quelle heure commence la croisière de nuit ?", "Vous choisissez un départ entre 19 h et 22 h. La croisière dure au moins 2 heures et peut être prolongée à 3 ou 4 heures."],
      ["Le dîner est-il inclus ?", "Le dîner est en option. Vous pouvez ajouter un dîner ou des mezzés, ou partir avec des boissons seulement. Le prix vous est donné avant confirmation."],
      ["Combien de personnes peuvent venir ?", "De 2 à 30 personnes. Le bateau est réservé à votre groupe."],
    ],
    it: [
      ["A che ora parte la crociera notturna sul Bosforo?", "Puoi scegliere una partenza tra le 19:00 e le 22:00. Il giro dura almeno 2 ore e si può prolungare a 3 o 4."],
      ["La cena è inclusa?", "La cena è facoltativa. Puoi aggiungere cena o meze, oppure uscire solo con le bevande. Ti diciamo il prezzo prima della conferma."],
      ["Quante persone possono partecipare?", "Da 2 a 30 persone. La barca è riservata al tuo gruppo."],
    ],
  },
  "yat-kiralama": {
    tr: [
      ["İstanbul'da en az kaç saatlik yat kiralanıyor?", "En az 2 saat. 3, 4, 6 ya da 8 saat de seçebilirsiniz; günlük kiralama da mümkün."],
      ["Yat kiralama fiyatı neye göre değişiyor?", "Tekneye, süreye, kişi sayısına ve istediğiniz ek hizmetlere göre değişiyor. Talebinizi bırakın; uygun tekneyi bulup fiyatı ödeme yapmadan önce size söyleyelim."],
      ["Kaptan kiralamaya dahil mi?", "Evet, bütün yat ve tekneler kaptanlı. Tekneyi sizin kullanmanız gerekmiyor. 50 kişiye kadar gruplara uygun tekne buluyoruz."],
    ],
    en: [
      ["What is the minimum time to rent a yacht in Istanbul?", "2 hours. You can also choose 3, 4, 6 or 8 hours, and daily charter is possible."],
      ["What does the price of a yacht rental depend on?", "The boat, the duration, the group size and any extras you want. Send a request; we find a suitable boat and tell you the price before you pay anything."],
      ["Is a captain included?", "Yes, every yacht and boat comes with a captain, so you don't need to sail it yourself. We find boats for groups of up to 50."],
    ],
    ar: [
      ["ما أقل مدة لاستئجار يخت في إسطنبول؟", "ساعتان. ويمكنك أيضاً اختيار ٣ أو ٤ أو ٦ أو ٨ ساعات، كما يمكن الاستئجار ليوم كامل."],
      ["على ماذا يعتمد سعر استئجار اليخت؟", "على القارب والمدة وعدد الأشخاص والخدمات الإضافية. أرسل طلبك لنجد القارب المناسب ونبلغك بالسعر قبل أن تدفع أي مبلغ."],
      ["هل القبطان مشمول؟", "نعم، جميع اليخوت والقوارب تأتي مع قبطان، فلا تحتاج إلى القيادة بنفسك. ونجد قوارب لمجموعات تصل إلى ٥٠ شخصاً."],
    ],
    fr: [
      ["Quelle est la durée minimale pour louer un yacht à Istanbul ?", "2 heures. Vous pouvez aussi choisir 3, 4, 6 ou 8 heures, ou louer à la journée."],
      ["De quoi dépend le prix d'une location de yacht ?", "Du bateau, de la durée, du nombre de personnes et des options. Envoyez une demande ; nous trouvons le bateau adapté et vous donnons le prix avant tout paiement."],
      ["Le capitaine est-il inclus ?", "Oui, tous les yachts et bateaux sont loués avec capitaine ; vous n'avez pas à naviguer vous-même. Nous trouvons des bateaux pour des groupes allant jusqu'à 50 personnes."],
    ],
    it: [
      ["Qual è la durata minima per noleggiare uno yacht a Istanbul?", "2 ore. Puoi scegliere anche 3, 4, 6 o 8 ore, oppure il noleggio a giornata."],
      ["Da cosa dipende il prezzo del noleggio?", "Dalla barca, dalla durata, dal numero di persone e dagli extra. Invia una richiesta: troviamo la barca adatta e ti diciamo il prezzo prima di qualsiasi pagamento."],
      ["Il capitano è incluso?", "Sì, tutti gli yacht e le barche hanno il capitano, quindi non devi condurre tu. Troviamo barche per gruppi fino a 50 persone."],
    ],
  },
  "jet-ski-kiralama": {
    tr: [
      ["Ehliyetim yok, jet ski'ye binebilir miyim?", "Evet, eğitmen eşliğinde binebilirsiniz. Ehliyetiniz varsa kendiniz de sürebilirsiniz."],
      ["Jet ski ne kadar süreyle kiralanıyor?", "30 dakika, 1 saat ya da 2 saat seçebilirsiniz. Yakıt, can yeleği ve kısa güvenlik bilgilendirmesi dahil."],
      ["Jet ski hangi mevsimde kiralanıyor?", "Yaz sezonu boyunca, 10:00 ile 18:00 arasındaki başlangıç saatlerinde."],
    ],
    en: [
      ["Can I ride a jet ski in Istanbul without a licence?", "Yes, you can ride with an instructor. If you are licensed, you can ride on your own."],
      ["How long can I rent a jet ski for?", "30 minutes, 1 hour or 2 hours. Fuel, a life jacket and a short safety briefing are included."],
      ["When is jet ski rental available?", "Throughout the summer season, with start times between 10:00 and 18:00."],
    ],
    ar: [
      ["هل يمكنني ركوب الجت سكي في إسطنبول بدون رخصة؟", "نعم، يمكنك الركوب مع مدرب. وإذا كانت لديك رخصة فيمكنك القيادة بنفسك."],
      ["ما مدة تأجير الجت سكي؟", "٣٠ دقيقة أو ساعة أو ساعتان. ويشمل الوقود وسترة النجاة وشرحاً قصيراً للسلامة."],
      ["متى يتوفر تأجير الجت سكي؟", "طوال موسم الصيف، بمواعيد تبدأ بين العاشرة صباحاً والسادسة مساءً."],
    ],
    fr: [
      ["Peut-on faire du jet ski à Istanbul sans permis ?", "Oui, avec un moniteur. Si vous avez le permis, vous pouvez piloter seul."],
      ["Pour combien de temps peut-on louer un jet ski ?", "30 minutes, 1 heure ou 2 heures. Le carburant, le gilet de sauvetage et un court briefing sécurité sont inclus."],
      ["À quelle période la location est-elle possible ?", "Pendant toute la saison d'été, avec des départs entre 10 h et 18 h."],
    ],
    it: [
      ["Posso guidare una moto d'acqua a Istanbul senza patente?", "Sì, con un istruttore. Se hai la patente puoi guidare da solo."],
      ["Per quanto tempo si noleggia una moto d'acqua?", "30 minuti, 1 ora o 2 ore. Carburante, giubbotto di salvataggio e un breve briefing sulla sicurezza sono inclusi."],
      ["In che periodo è disponibile il noleggio?", "Per tutta la stagione estiva, con orari di inizio tra le 10:00 e le 18:00."],
    ],
  },
  "hiz-motoru-kiralama": {
    tr: [
      ["Hız motorunu kendim mi kullanacağım?", "Hayır, hız motorları kaptanlı. Yakıt ve can yelekleri de dahil."],
      ["Hız motoruyla iki nokta arasında transfer yapılıyor mu?", "Evet. Boğaz turu yapabilir ya da bir noktadan diğerine geçmek için kiralayabilirsiniz. Nereden nereye gideceğinizi not alanına yazmanız yeterli."],
      ["Kaç kişi binebilir, en az ne kadar kiralanır?", "8 kişiye kadar binilebilir. En az kiralama süresi 1 saat; 2 ya da 3 saat de seçebilirsiniz."],
    ],
    en: [
      ["Do I drive the speedboat myself?", "No, speedboats come with a captain. Fuel and life jackets are included too."],
      ["Can I book a speedboat transfer between two points?", "Yes. You can take a Bosphorus tour or rent it just to get from one point to another. Write your route in the notes field."],
      ["How many people fit and what is the minimum time?", "Up to 8 people. The minimum is 1 hour; you can also choose 2 or 3 hours."],
    ],
    ar: [
      ["هل أقود القارب السريع بنفسي؟", "لا، القوارب السريعة تأتي مع قبطان. والوقود وسترات النجاة مشمولة أيضاً."],
      ["هل يمكن حجز نقل بالقارب السريع بين نقطتين؟", "نعم. يمكنك القيام بجولة في البوسفور أو استئجاره للانتقال من نقطة إلى أخرى. اكتب مسارك في خانة الملاحظات."],
      ["كم شخصاً يتسع وما أقل مدة؟", "حتى ٨ أشخاص. أقل مدة ساعة واحدة، ويمكنك اختيار ساعتين أو ثلاث ساعات."],
    ],
    fr: [
      ["Est-ce que je pilote moi-même la vedette ?", "Non, les bateaux rapides sont loués avec capitaine. Le carburant et les gilets de sauvetage sont inclus."],
      ["Peut-on réserver un transfert entre deux points ?", "Oui. Vous pouvez faire un tour du Bosphore ou simplement aller d'un point à un autre. Indiquez votre trajet dans le champ de notes."],
      ["Combien de personnes et quelle durée minimale ?", "Jusqu'à 8 personnes. La durée minimale est de 1 heure ; vous pouvez aussi choisir 2 ou 3 heures."],
    ],
    it: [
      ["Guido io il motoscafo?", "No, i motoscafi hanno il capitano. Anche carburante e giubbotti di salvataggio sono inclusi."],
      ["Si può prenotare un transfer tra due punti?", "Sì. Puoi fare un tour del Bosforo o noleggiarlo solo per spostarti da un punto all'altro. Scrivi il tragitto nel campo note."],
      ["Quante persone possono salire e qual è la durata minima?", "Fino a 8 persone. La durata minima è 1 ora; puoi scegliere anche 2 o 3 ore."],
    ],
  },
  "kurek-teknesi-kiralama": {
    tr: [
      ["Çocuklarla kürek teknesine binilir mi?", "Evet, çocuk can yeleği de veriyoruz. Yola çıkmadan önce kısa bir bilgilendirme yapılıyor."],
      ["Kürek teknesi ya da kano kaç saatliğine kiralanıyor?", "1, 2 ya da 3 saat seçebilirsiniz. 4 kişiye kadar uygun."],
    ],
    en: [
      ["Can children come on the rowing boat?", "Yes, we have children's life jackets too. You get a short briefing before you set off."],
      ["How long can I rent a rowing boat or canoe?", "1, 2 or 3 hours, for up to 4 people."],
    ],
    ar: [
      ["هل يمكن للأطفال ركوب قارب التجديف؟", "نعم، تتوفر سترات نجاة للأطفال أيضاً. ونقدم شرحاً قصيراً قبل الانطلاق."],
      ["ما مدة تأجير قارب التجديف أو الكانو؟", "ساعة أو ساعتان أو ثلاث ساعات، وحتى ٤ أشخاص."],
    ],
    fr: [
      ["Les enfants peuvent-ils monter dans la barque ?", "Oui, nous avons aussi des gilets de sauvetage pour enfants. Un court briefing est donné avant le départ."],
      ["Pour combien de temps peut-on louer une barque ou un canoë ?", "1, 2 ou 3 heures, jusqu'à 4 personnes."],
    ],
    it: [
      ["I bambini possono salire sulla barca a remi?", "Sì, abbiamo anche giubbotti di salvataggio per bambini. Prima di partire c'è un breve briefing."],
      ["Per quanto tempo si noleggia una barca a remi o una canoa?", "1, 2 o 3 ore, fino a 4 persone."],
    ],
  },
  "adalar-turu": {
    tr: [
      ["Adalar tekne turunda hangi adalara gidiliyor?", "Büyükada, Heybeliada ve Burgazada'nın sakin koylarında demirliyoruz."],
      ["Adalar turu ne kadar sürüyor?", "Tam gün, yaklaşık 8 saat. Sabah 09:00, 10:00 ya da 11:00'de çıkıp akşamüstü dönüyoruz."],
      ["Yanımızda ne getirmeliyiz, yemek var mı?", "Mayonuzu getirmeniz yeterli; havlu ve can yelekleri teknede. Öğle yemeğini isterseniz ekliyoruz."],
    ],
    en: [
      ["Which islands does the Princes' Islands boat tour visit?", "We anchor in the quiet bays of Büyükada, Heybeliada and Burgazada."],
      ["How long is the Princes' Islands tour?", "A full day, about 8 hours. We leave at 09:00, 10:00 or 11:00 and return in the late afternoon."],
      ["What should we bring, and is there food?", "Just bring your swimwear; towels and life jackets are on board. Lunch can be added if you wish."],
    ],
    ar: [
      ["ما الجزر التي تزورها جولة جزر الأميرات؟", "نرسو في الخلجان الهادئة لجزر بيوك أدا وهيبلي أدا وبورغاز أدا."],
      ["كم تستغرق جولة جزر الأميرات؟", "يوماً كاملاً، نحو ٨ ساعات. ننطلق صباحاً بين التاسعة والحادية عشرة ونعود قبيل المساء."],
      ["ماذا نحضر معنا وهل يوجد طعام؟", "أحضروا ملابس السباحة فقط؛ المناشف وسترات النجاة متوفرة على القارب. ويمكن إضافة الغداء حسب الرغبة."],
    ],
    fr: [
      ["Quelles îles visite-t-on ?", "Nous mouillons dans les criques calmes de Büyükada, Heybeliada et Burgazada."],
      ["Combien de temps dure l'excursion aux îles des Princes ?", "Une journée, environ 8 heures. Départ à 9 h, 10 h ou 11 h et retour en fin d'après-midi."],
      ["Que faut-il apporter, et y a-t-il un repas ?", "Apportez simplement votre maillot de bain ; les serviettes et les gilets de sauvetage sont à bord. Le déjeuner est en option."],
    ],
    it: [
      ["Quali isole si visitano?", "Ci ancoriamo nelle baie tranquille di Büyükada, Heybeliada e Burgazada."],
      ["Quanto dura il tour delle Isole dei Principi?", "Una giornata intera, circa 8 ore. Si parte alle 9:00, alle 10:00 o alle 11:00 e si rientra nel tardo pomeriggio."],
      ["Cosa bisogna portare e si mangia a bordo?", "Basta il costume; asciugamani e giubbotti di salvataggio sono a bordo. Il pranzo si può aggiungere su richiesta."],
    ],
  },
  "gun-batimi-turu": {
    tr: [
      ["Gün batımı turu saat kaçta başlıyor?", "Mevsime göre değişiyor. Takvimde 16:30 ile 19:30 arasında saatler var; seçtiğiniz günün gün batımına denk gelecek şekilde birlikte netleştiriyoruz."],
      ["Tur nereden geçiyor?", "Kız Kulesi ve Sarayburnu önünden. Güneşin tarihi yarımadanın arkasında batışını denizden izliyorsunuz."],
      ["Teknede ikram var mı?", "Çay, kahve ve meşrubat dahil. Yemek, pasta, fotoğrafçı ya da müzisyen de ekletebilirsiniz."],
    ],
    en: [
      ["What time does the sunset cruise start?", "It depends on the season. The calendar offers times between 16:30 and 19:30, and we settle the exact time with you to match the sunset on your day."],
      ["What is the route?", "Past the Maiden's Tower and Seraglio Point. You watch the sun set behind the historic peninsula from the water."],
      ["Are drinks served on board?", "Tea, coffee and soft drinks are included. You can also add food, a cake, a photographer or a musician."],
    ],
    ar: [
      ["متى تبدأ جولة الغروب؟", "يختلف ذلك حسب الموسم. يعرض التقويم مواعيد بين الرابعة والنصف والسابعة والنصف مساءً، ونحدد معك الوقت المناسب لغروب ذلك اليوم."],
      ["ما مسار الجولة؟", "أمام برج الفتاة ورأس السراي، حيث تشاهد غروب الشمس خلف شبه الجزيرة التاريخية من البحر."],
      ["هل تُقدَّم مشروبات على القارب؟", "الشاي والقهوة والمشروبات الغازية مشمولة. ويمكن إضافة طعام أو كعكة أو مصور أو موسيقي."],
    ],
    fr: [
      ["À quelle heure commence la croisière au coucher du soleil ?", "Cela dépend de la saison. Le calendrier propose des départs entre 16 h 30 et 19 h 30 ; nous fixons l'heure avec vous selon le coucher du soleil du jour choisi."],
      ["Quel est l'itinéraire ?", "Devant la tour de Léandre et la pointe du Sérail. Vous voyez le soleil se coucher derrière la péninsule historique depuis la mer."],
      ["Des boissons sont-elles servies à bord ?", "Le thé, le café et les boissons sans alcool sont inclus. Vous pouvez ajouter un repas, un gâteau, un photographe ou un musicien."],
    ],
    it: [
      ["A che ora parte la crociera al tramonto?", "Dipende dalla stagione. Il calendario propone orari tra le 16:30 e le 19:30; fissiamo insieme l'ora giusta per il tramonto del giorno scelto."],
      ["Qual è il percorso?", "Davanti alla Torre della Fanciulla e a Punta del Serraglio. Si guarda il sole tramontare dietro la penisola storica dal mare."],
      ["Ci sono bevande a bordo?", "Tè, caffè e bibite sono inclusi. Puoi aggiungere cibo, torta, fotografo o musicista."],
    ],
  },
  "teknede-kutlama": {
    tr: [
      ["Teknede doğum günü kaç kişiyle yapılabilir?", "2 kişiden 50 kişiye kadar. Tekneyi kişi sayınıza göre seçiyoruz."],
      ["Süsleme, pasta ve müziği siz mi ayarlıyorsunuz?", "Evet. Tekneyi temanıza göre süslüyor; pasta, yemek, müzik sistemi ya da DJ'i ayarlıyoruz. Ek hizmetlerin fiyatını onaydan önce söylüyoruz."],
      ["Kına, bekarlığa veda ya da şirket kutlaması da olur mu?", "Olur. Kutlamalar 2 ile 4 saat arasında sürüyor; öğlen ya da akşam başlayan saatlerden birini seçebilirsiniz."],
    ],
    en: [
      ["How many people can come to a birthday party on a boat?", "From 2 to 50 guests. We choose the boat to fit your group."],
      ["Do you arrange the decoration, cake and music?", "Yes. We decorate the boat to your theme and arrange the cake, food, sound system or DJ. You get the price of extras before you confirm."],
      ["Can we hold a henna night, bachelorette or company party?", "Yes. Parties last between 2 and 4 hours, and you can choose a midday, afternoon or evening start."],
    ],
    ar: [
      ["كم شخصاً يمكن أن يحضر حفلة عيد ميلاد على القارب؟", "من شخصين حتى ٥٠ شخصاً. نختار القارب حسب عدد ضيوفك."],
      ["هل ترتبون الزينة والكعكة والموسيقى؟", "نعم. نزين القارب حسب الموضوع الذي تختاره ونرتب الكعكة والطعام والنظام الصوتي أو الدي جي. ونبلغك بأسعار الإضافات قبل التأكيد."],
      ["هل يمكن إقامة ليلة حناء أو حفلة توديع عزوبية أو احتفال شركة؟", "نعم. تستمر الاحتفالات بين ساعتين وأربع ساعات، ويمكنك اختيار بداية ظهراً أو عصراً أو مساءً."],
    ],
    fr: [
      ["Combien de personnes pour un anniversaire en bateau ?", "De 2 à 50 personnes. Nous choisissons le bateau selon votre groupe."],
      ["Vous occupez-vous de la décoration, du gâteau et de la musique ?", "Oui. Nous décorons le bateau selon votre thème et organisons le gâteau, le repas, la sonorisation ou le DJ. Le prix des options vous est donné avant confirmation."],
      ["Peut-on organiser une soirée henné, un EVJF ou une fête d'entreprise ?", "Oui. Les fêtes durent de 2 à 4 heures, avec un début à midi, l'après-midi ou le soir."],
    ],
    it: [
      ["Quante persone possono partecipare a un compleanno in barca?", "Da 2 a 50 persone. Scegliamo la barca in base al gruppo."],
      ["Pensate voi a decorazioni, torta e musica?", "Sì. Decoriamo la barca secondo il tuo tema e organizziamo torta, cibo, impianto audio o DJ. Ti diciamo il prezzo degli extra prima della conferma."],
      ["Si può fare una notte dell'henné, un addio al nubilato o una festa aziendale?", "Sì. Le feste durano da 2 a 4 ore, con inizio a mezzogiorno, nel pomeriggio o di sera."],
    ],
  },
  "tekne-bakimi": {
    tr: [
      ["Hangi bakım işlerini yaptırabilirim?", "Periyodik bakım, zehirli boya ve cila, iç-dış temizlik, kışlama ve çekek. Listede olmayan bir işiniz varsa onu da yazabilirsiniz."],
      ["Tekne bakımı için nasıl fiyat alırım?", "Formda tekne tipini, boyunu, nerede olduğunu ve yapılacak işi yazın. Ustalarla görüşüp size fiyat ve tarihle dönelim."],
    ],
    en: [
      ["What maintenance work can I have done?", "Periodic maintenance, antifouling and polishing, interior and exterior cleaning, winterizing and haul-out. If your job isn't listed, just describe it."],
      ["How do I get a price for boat maintenance?", "Fill in the boat type, length, location and the work needed. We talk to the technicians and come back with a price and a date."],
    ],
    ar: [
      ["ما أعمال الصيانة المتوفرة؟", "الصيانة الدورية، والطلاء المضاد للحشف والتلميع، والتنظيف الداخلي والخارجي، والتخزين الشتوي والرفع من الماء. وإذا لم يكن عملك في القائمة فاكتبه لنا."],
      ["كيف أحصل على سعر لصيانة القارب؟", "اكتب في النموذج نوع القارب وطوله ومكانه والعمل المطلوب. نتحدث مع الفنيين ونعود إليك بالسعر والموعد."],
    ],
    fr: [
      ["Quels travaux d'entretien proposez-vous ?", "Entretien périodique, antifouling et polissage, nettoyage intérieur et extérieur, hivernage et mise à sec. Si votre besoin n'est pas dans la liste, décrivez-le."],
      ["Comment obtenir un prix pour l'entretien de mon bateau ?", "Indiquez le type, la longueur et l'emplacement du bateau ainsi que le travail à faire. Nous consultons les techniciens et revenons avec un prix et une date."],
    ],
    it: [
      ["Quali lavori di manutenzione si possono fare?", "Manutenzione periodica, antivegetativa e lucidatura, pulizia interna ed esterna, rimessaggio e alaggio. Se il tuo lavoro non è in elenco, descrivilo."],
      ["Come ottengo un prezzo per la manutenzione?", "Indica tipo, lunghezza e posizione della barca e il lavoro da fare. Parliamo con i tecnici e ti ricontattiamo con prezzo e data."],
    ],
  },
  "usta-bul": {
    tr: [
      ["Hangi işler için tekne ustası buluyorsunuz?", "Motor, elektrik ve elektronik, tesisat, branda ve döşeme, ahşap ve fiberglas işleri için."],
      ["Tekne ustası bulmak için ne yapmalıyım?", "İş türünü seçin, arızayı kısaca anlatın ve teknenin nerede olduğunu yazın. Uygun ustayla görüşüp size fiyat ve tarihle döneriz."],
    ],
    en: [
      ["What kind of boat technicians can you find?", "Engine, electrical and electronics, plumbing, canvas and upholstery, wood and fibreglass."],
      ["How do I find a boat technician in Istanbul?", "Choose the type of work, describe the fault briefly and tell us where the boat is. We talk to the right technician and get back to you with a price and date."],
    ],
    ar: [
      ["ما التخصصات التي تجدون لها فنيين؟", "المحركات، والكهرباء والإلكترونيات، والسباكة، والأقمشة والتنجيد، والخشب والفايبرغلاس."],
      ["كيف أجد فني قوارب في إسطنبول؟", "اختر نوع العمل وصف العطل باختصار واكتب مكان القارب. نتحدث مع الفني المناسب ونعود إليك بالسعر والموعد."],
    ],
    fr: [
      ["Pour quels travaux trouvez-vous un technicien ?", "Moteur, électricité et électronique, plomberie, sellerie et tapisserie, bois et fibre de verre."],
      ["Comment trouver un technicien bateau à Istanbul ?", "Choisissez le type de travaux, décrivez brièvement la panne et indiquez où se trouve le bateau. Nous contactons le bon technicien et revenons avec un prix et une date."],
    ],
    it: [
      ["Per quali lavori trovate un tecnico?", "Motore, impianto elettrico ed elettronica, idraulica, tappezzeria e cappotte, legno e vetroresina."],
      ["Come trovo un tecnico nautico a Istanbul?", "Scegli il tipo di lavoro, descrivi brevemente il guasto e indica dove si trova la barca. Parliamo con il tecnico giusto e ti ricontattiamo con prezzo e data."],
    ],
  },
};
