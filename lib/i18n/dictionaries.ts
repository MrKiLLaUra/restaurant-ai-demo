export type Locale = 'en' | 'ru' | 'el'

export const LOCALES: { code: Locale; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'el', label: 'Ελληνικά', short: 'GR' },
]

type Dict = Record<string, string>

const en: Dict = {
  'nav.home': 'Home', 'nav.menu': 'Menu', 'nav.gallery': 'Gallery', 'nav.about': 'About', 'nav.faq': 'FAQ', 'nav.contact': 'Contact',
  'nav.reserve': 'Reserve a table',
  'common.viewMenu': 'View the menu', 'common.viewGallery': 'View gallery', 'common.fullMenu': 'Full menu',
  'common.ourStory': 'Our story', 'common.backHome': 'Back to home', 'common.reserve': 'Reserve a table',

  'announce.text': 'Now taking reservations for summer terrace dining — book your table by the sea.',
  'announce.cta': 'Reserve →',

  // Hero
  'hero.eyebrow': 'Est. Limassol · Cyprus',
  'hero.title': 'Seasonal Mediterranean, by the Limassol coast',
  'hero.sub': 'Charcoal-grilled fish, mezze made to share, and a long table by the sea. Unhurried dining, the way the coast intended.',

  // Story
  'story.eyebrow': 'Our table',
  'story.title': 'Cooking that tastes of the place it comes from',
  'story.p1': 'We cook simply and seasonally — fish landed on the coast, vegetables from nearby growers, olive oil pressed not far from the door. Nothing fussy, nothing rushed.',
  'story.p2': 'Pull up a chair on the terrace, order a little of everything, and let the afternoon turn into evening.',

  // Signatures
  'sig.eyebrow': 'From the kitchen', 'sig.title': 'Signature plates',
  // Gallery teaser
  'gt.eyebrow': 'The room & the plates', 'gt.title': 'A look around',
  // Find us
  'find.eyebrow': 'Find us', 'find.title': 'By the water, all year round',
  // Reviews
  'rev.eyebrow': 'Reviews', 'rev.title': 'Kind words', 'rev.note': 'Illustrative reviews — written for this demo, not real testimonials.',
  'rev.google': 'Google rating', 'rev.googleSub': 'based on {n} reviews (illustrative)',
  // CTA
  'cta.title': 'Join us by the sea', 'cta.sub': 'Lunch, dinner, or a long lazy afternoon on the terrace. We’d love to have you.',

  // Menu page
  'menu.eyebrow': 'À la carte', 'menu.title': 'Our menu', 'menu.sub': 'Served all day. Dishes change with the season and the catch.',
  'menu.allergy': 'Please let us know about any allergies or dietary requirements. Prices in euro, service not included.',

  // Gallery page
  'gal.eyebrow': 'Gallery', 'gal.title': 'A look around', 'gal.sub': 'The room, the terrace and a few of the plates. Tap any photo to view.',

  // About page
  'about.eyebrow': 'Our story', 'about.title': 'A little of everything, by the sea',
  'about.lead': 'Limen began with a simple idea — that the best meals are unhurried, generous, and tied to the place they come from.',
  'about.p1': 'Our kitchen leans on the Cypriot coast: fish brought in that morning, vegetables from growers up the road, herbs and citrus from the garden. We grill over charcoal, dress with good olive oil, and keep things honest.',
  'about.p2': 'Come hungry, order a little of everything to share, and stay as long as you like. That’s the whole philosophy.',
  'about.e1k': 'Seasonal', 'about.e1v': 'We cook with what the season and the coast give us — menus shift week to week.',
  'about.e2k': 'Coastal', 'about.e2v': 'Fish landed nearby, local growers, olive oil pressed close to home.',
  'about.e3k': 'Unhurried', 'about.e3v': 'Long lunches, shared plates, no rush. The way the Mediterranean eats.',
  'about.hours': 'Opening hours', 'about.come': 'Come and see us',
  'about.comeSub': 'Walk-ins welcome, but a table is never a bad idea.',

  // FAQ
  'faq.eyebrow': 'Good to know', 'faq.title': 'Frequently asked', 'faq.sub': 'Answered by our AI assistant, trained on the restaurant. Ask it anything else in the chat.',
  'faq.askMore': 'Ask the assistant',

  // Contact / form
  'contact.eyebrow': 'Reservations', 'contact.title': 'Book a table', 'contact.sub': 'Tell us when you’d like to join us and we’ll confirm by phone or WhatsApp.',
  'contact.find': 'Find us', 'contact.hours': 'Hours',
  'form.book': 'Book a table', 'form.general': 'General enquiry',
  'form.name': 'Your name', 'form.phone': 'Phone number', 'form.email': 'Email (optional)',
  'form.date': 'Date', 'form.time': 'Time', 'form.guests': 'Guests', 'form.select': 'Select',
  'form.msgRes': 'Anything we should know? (allergies, occasion…)', 'form.msgGen': 'Your message',
  'form.requestRes': 'Request reservation', 'form.sendMsg': 'Send message', 'form.sending': 'Sending…',
  'form.demoNote': 'This is a demo — nothing is sent or stored.',
  'form.successTitle': 'That’s the flow!', 'form.successBody': 'On a live site this would reach the restaurant by email and WhatsApp. This is a demo — nothing was sent or stored.',

  // Hours (day ranges)
  'hours.d1': 'Monday – Thursday', 'hours.d2': 'Friday – Saturday', 'hours.d3': 'Sunday',

  // Footer
  'footer.hours': 'Opening hours', 'footer.visit': 'Visit & contact', 'footer.newsletter': 'Newsletter',
  'footer.newsletterSub': 'Seasonal menus & events, now and then.', 'footer.subscribe': 'Subscribe',
  'footer.subscribed': 'Thanks! This is a demo — nothing was sent or stored.', 'footer.email': 'Your email',
  'footer.rights': 'a fictional demo.', 'footer.legal': 'Legal & Privacy', 'footer.builtBy': 'A demo by',

  // Cookie / guard
  'cookie.title': 'A quick note', 'cookie.body': 'This demo uses no tracking cookies. We only use local storage to remember your language and that you’ve seen this message.', 'cookie.learn': 'Learn more', 'cookie.accept': 'Got it',
  'guard.toast': 'This is a demo — calling, email and WhatsApp are disabled. No real venue is contacted.',

  // AI badge
  'badge.tip': 'AI-powered site',

  // Chat
  'chat.header': 'Limen Assistant', 'chat.status': 'AI · replies instantly',
  'chat.greeting': 'Hi! I’m Limen’s assistant. Ask me about the menu, opening hours, or booking a table — I’m here 24/7.',
  'chat.greetingBack': 'Welcome back! Anything I can help with — menu, hours, or a table?',
  'chat.placeholder': 'Ask about menu, hours, booking…',
  'chat.q.menu': 'What’s on the menu?', 'chat.q.hours': 'Opening hours?', 'chat.q.book': 'Book a table', 'chat.q.vegan': 'Vegan options?',
  'chat.r.menu': 'We serve seasonal Mediterranean — mezze, fish from the coast, charcoal grill and desserts. Mains run roughly €16–26. Want me to point you to the full menu?',
  'chat.r.hours': 'We’re open Mon–Thu 12:00–23:00, Fri–Sat 12:00–00:00, and Sun 12:00–22:00. Shall I help you book a table?',
  'chat.r.book': 'Happy to help you book. What date, time and how many guests? I’ll pass it to the team — or you can use the reservation form.',
  'chat.r.location': 'You’ll find us at 17 Coastal Avenue, Limassol — right by the water. Want directions or to reserve?',
  'chat.r.vegan': 'Plenty — the mezze, village salad, smoked aubergine, grilled vegetables and the orange & almond cake are all vegetarian, and several are vegan. Tell me any allergies and I’ll guide you.',
  'chat.r.greeting': 'Hello! I can help with the menu, hours, directions or booking a table. What would you like?',
  'chat.r.fallback': 'Good question — on a live site I’d answer that from the restaurant’s own info. This is a scripted demo, so leave your name and number and the team will follow up.',
  'chat.leadPrompt': 'Before I hand you to the team, can I take a name and number so they can confirm your table?',
  'chat.leadName': 'Your name', 'chat.leadPhone': 'Your phone', 'chat.leadCta': 'Send to the team →',
  'chat.leadDone': 'Thanks {name}! In a live site the team would now get your details and the full chat. This is a demo, so nothing was sent.',
  'chat.escalate': 'Continue on WhatsApp', 'chat.transcript': 'A transcript would be emailed to the restaurant so no lead is lost.',
  'chat.powered': 'AI assistant · demo',
}

const ru: Dict = {
  'nav.home': 'Главная', 'nav.menu': 'Меню', 'nav.gallery': 'Галерея', 'nav.about': 'О нас', 'nav.faq': 'Вопросы', 'nav.contact': 'Контакты',
  'nav.reserve': 'Забронировать стол',
  'common.viewMenu': 'Смотреть меню', 'common.viewGallery': 'Галерея', 'common.fullMenu': 'Всё меню',
  'common.ourStory': 'Наша история', 'common.backHome': 'На главную', 'common.reserve': 'Забронировать стол',

  'announce.text': 'Открыто бронирование на летней террасе у моря — забронируйте свой стол.',
  'announce.cta': 'Бронь →',

  'hero.eyebrow': 'Лимасол · Кипр',
  'hero.title': 'Сезонная средиземноморская кухня у побережья Лимасола',
  'hero.sub': 'Рыба на углях, мезе для компании и длинный стол у моря. Неспешные ужины, как и задумано на побережье.',

  'story.eyebrow': 'Наш стол',
  'story.title': 'Кухня со вкусом своего места',
  'story.p1': 'Мы готовим просто и по сезону — рыба с побережья, овощи от местных фермеров, оливковое масло отжато неподалёку. Ничего лишнего, без спешки.',
  'story.p2': 'Садитесь на террасе, закажите всего понемногу и позвольте дню перейти в вечер.',

  'sig.eyebrow': 'С кухни', 'sig.title': 'Фирменные блюда',
  'gt.eyebrow': 'Зал и блюда', 'gt.title': 'Осмотритесь',
  'find.eyebrow': 'Как нас найти', 'find.title': 'У воды, круглый год',
  'rev.eyebrow': 'Отзывы', 'rev.title': 'Тёплые слова', 'rev.note': 'Иллюстративные отзывы — для демо, не настоящие.',
  'rev.google': 'Рейтинг Google', 'rev.googleSub': 'на основе {n} отзывов (иллюстративно)',
  'cta.title': 'Присоединяйтесь к нам у моря', 'cta.sub': 'Обед, ужин или долгий ленивый день на террасе. Будем рады вам.',

  'menu.eyebrow': 'À la carte', 'menu.title': 'Наше меню', 'menu.sub': 'Подаём весь день. Блюда меняются по сезону и улову.',
  'menu.allergy': 'Сообщите об аллергии или диете. Цены в евро, обслуживание не включено.',

  'gal.eyebrow': 'Галерея', 'gal.title': 'Осмотритесь', 'gal.sub': 'Зал, терраса и некоторые блюда. Нажмите на фото, чтобы открыть.',

  'about.eyebrow': 'Наша история', 'about.title': 'Всего понемногу, у моря',
  'about.lead': 'Limen начался с простой идеи — лучшие трапезы неспешны, щедры и связаны с местом, откуда они родом.',
  'about.p1': 'Наша кухня опирается на кипрское побережье: утренняя рыба, овощи от соседних фермеров, травы и цитрусы из сада. Готовим на углях, заправляем хорошим маслом и остаёмся честными.',
  'about.p2': 'Приходите голодными, заказывайте всего понемногу и оставайтесь сколько хотите. Вот и вся философия.',
  'about.e1k': 'По сезону', 'about.e1v': 'Готовим из того, что даёт сезон и побережье — меню меняется неделя к неделе.',
  'about.e2k': 'У побережья', 'about.e2v': 'Рыба с моря рядом, местные фермеры, оливковое масло из соседних краёв.',
  'about.e3k': 'Без спешки', 'about.e3v': 'Долгие обеды, общие блюда, без суеты. Так ест Средиземноморье.',
  'about.hours': 'Часы работы', 'about.come': 'Приходите к нам',
  'about.comeSub': 'Без брони тоже рады, но столик не помешает.',

  'faq.eyebrow': 'Полезно знать', 'faq.title': 'Частые вопросы', 'faq.sub': 'Отвечает наш ИИ-ассистент, обученный на ресторане. Спросите что угодно в чате.',
  'faq.askMore': 'Спросить ассистента',

  'contact.eyebrow': 'Бронирование', 'contact.title': 'Забронировать стол', 'contact.sub': 'Сообщите, когда хотите прийти, и мы подтвердим по телефону или в WhatsApp.',
  'contact.find': 'Как нас найти', 'contact.hours': 'Часы',
  'form.book': 'Забронировать', 'form.general': 'Общий вопрос',
  'form.name': 'Ваше имя', 'form.phone': 'Телефон', 'form.email': 'Email (необязательно)',
  'form.date': 'Дата', 'form.time': 'Время', 'form.guests': 'Гостей', 'form.select': 'Выбрать',
  'form.msgRes': 'Что-то важное? (аллергии, повод…)', 'form.msgGen': 'Ваше сообщение',
  'form.requestRes': 'Запросить бронь', 'form.sendMsg': 'Отправить', 'form.sending': 'Отправка…',
  'form.demoNote': 'Это демо — ничего не отправляется и не сохраняется.',
  'form.successTitle': 'Вот как это работает!', 'form.successBody': 'На реальном сайте это ушло бы ресторану на email и в WhatsApp. Это демо — ничего не отправлено.',

  'hours.d1': 'Понедельник – Четверг', 'hours.d2': 'Пятница – Суббота', 'hours.d3': 'Воскресенье',

  'footer.hours': 'Часы работы', 'footer.visit': 'Контакты', 'footer.newsletter': 'Рассылка',
  'footer.newsletterSub': 'Сезонные меню и события, время от времени.', 'footer.subscribe': 'Подписаться',
  'footer.subscribed': 'Спасибо! Это демо — ничего не отправлено.', 'footer.email': 'Ваш email',
  'footer.rights': 'вымышленное демо.', 'footer.legal': 'Правовая информация', 'footer.builtBy': 'Демо от',

  'cookie.title': 'Небольшое уведомление', 'cookie.body': 'Это демо не использует трекинг-куки. Локально храним только язык и факт показа сообщения.', 'cookie.learn': 'Подробнее', 'cookie.accept': 'Понятно',
  'guard.toast': 'Это демо — звонки, email и WhatsApp отключены. Реальное заведение не получает обращений.',

  'badge.tip': 'Сайт на базе ИИ',

  'chat.header': 'Ассистент Limen', 'chat.status': 'ИИ · отвечает мгновенно',
  'chat.greeting': 'Привет! Я ассистент Limen. Спросите о меню, часах работы или бронировании — я на связи 24/7.',
  'chat.greetingBack': 'С возвращением! Чем помочь — меню, часы или столик?',
  'chat.placeholder': 'Спросите о меню, часах, броне…',
  'chat.q.menu': 'Что в меню?', 'chat.q.hours': 'Часы работы?', 'chat.q.book': 'Забронировать стол', 'chat.q.vegan': 'Веганские блюда?',
  'chat.r.menu': 'У нас сезонная средиземноморская кухня — мезе, рыба с побережья, угли и десерты. Основные блюда примерно €16–26. Показать всё меню?',
  'chat.r.hours': 'Мы открыты Пн–Чт 12:00–23:00, Пт–Сб 12:00–00:00, Вс 12:00–22:00. Помочь забронировать стол?',
  'chat.r.book': 'С радостью помогу с бронью. На какую дату, время и сколько гостей? Передам команде — или используйте форму бронирования.',
  'chat.r.location': 'Мы на 17 Coastal Avenue, Лимасол — у самой воды. Маршрут или бронь?',
  'chat.r.vegan': 'Достаточно — мезе, деревенский салат, баклажаны, овощи на гриле и апельсиново-миндальный пирог вегетарианские, часть веганская. Скажите про аллергии — подскажу.',
  'chat.r.greeting': 'Здравствуйте! Помогу с меню, часами, маршрутом или бронью. Что вас интересует?',
  'chat.r.fallback': 'Хороший вопрос — на реальном сайте я бы ответил из данных ресторана. Это демо: оставьте имя и телефон, команда свяжется.',
  'chat.leadPrompt': 'Прежде чем передать команде — подскажите имя и телефон, чтобы подтвердить столик?',
  'chat.leadName': 'Ваше имя', 'chat.leadPhone': 'Телефон', 'chat.leadCta': 'Отправить команде →',
  'chat.leadDone': 'Спасибо, {name}! На реальном сайте команда получила бы ваши данные и всю переписку. Это демо — ничего не отправлено.',
  'chat.escalate': 'Продолжить в WhatsApp', 'chat.transcript': 'Стенограмма ушла бы ресторану на email, чтобы не потерять заявку.',
  'chat.powered': 'ИИ-ассистент · демо',
}

const el: Dict = {
  'nav.home': 'Αρχική', 'nav.menu': 'Μενού', 'nav.gallery': 'Φωτογραφίες', 'nav.about': 'Σχετικά', 'nav.faq': 'Συχνές ερωτήσεις', 'nav.contact': 'Επικοινωνία',
  'nav.reserve': 'Κράτηση τραπεζιού',
  'common.viewMenu': 'Δείτε το μενού', 'common.viewGallery': 'Φωτογραφίες', 'common.fullMenu': 'Όλο το μενού',
  'common.ourStory': 'Η ιστορία μας', 'common.backHome': 'Στην αρχική', 'common.reserve': 'Κράτηση τραπεζιού',

  'announce.text': 'Δεχόμαστε κρατήσεις για το καλοκαιρινό τραπέζι στη βεράντα — κλείστε τραπέζι δίπλα στη θάλασσα.',
  'announce.cta': 'Κράτηση →',

  'hero.eyebrow': 'Λεμεσός · Κύπρος',
  'hero.title': 'Εποχιακή μεσογειακή κουζίνα, στην ακτή της Λεμεσού',
  'hero.sub': 'Ψάρι στα κάρβουνα, μεζέδες για μοίρασμα και ένα μακρύ τραπέζι δίπλα στη θάλασσα. Φαγητό χωρίς βιασύνη, όπως το θέλει η ακτή.',

  'story.eyebrow': 'Το τραπέζι μας',
  'story.title': 'Μαγειρική με τη γεύση του τόπου της',
  'story.p1': 'Μαγειρεύουμε απλά και εποχιακά — ψάρι από την ακτή, λαχανικά από κοντινούς παραγωγούς, ελαιόλαδο από εδώ κοντά. Τίποτα περιττό, χωρίς βιασύνη.',
  'story.p2': 'Καθίστε στη βεράντα, παραγγείλετε λίγο απ’ όλα και αφήστε το απόγευμα να γίνει βράδυ.',

  'sig.eyebrow': 'Από την κουζίνα', 'sig.title': 'Τα πιάτα μας',
  'gt.eyebrow': 'Ο χώρος & τα πιάτα', 'gt.title': 'Μια ματιά γύρω',
  'find.eyebrow': 'Πού θα μας βρείτε', 'find.title': 'Δίπλα στο νερό, όλο τον χρόνο',
  'rev.eyebrow': 'Κριτικές', 'rev.title': 'Καλά λόγια', 'rev.note': 'Ενδεικτικές κριτικές — για το demo, όχι πραγματικές.',
  'rev.google': 'Βαθμολογία Google', 'rev.googleSub': 'βάσει {n} κριτικών (ενδεικτικά)',
  'cta.title': 'Ελάτε μαζί μας δίπλα στη θάλασσα', 'cta.sub': 'Μεσημέρι, βράδυ ή ένα τεμπέλικο απόγευμα στη βεράντα. Θα χαρούμε να σας έχουμε.',

  'menu.eyebrow': 'À la carte', 'menu.title': 'Το μενού μας', 'menu.sub': 'Σερβίρεται όλη μέρα. Τα πιάτα αλλάζουν με την εποχή και την ψαριά.',
  'menu.allergy': 'Ενημερώστε μας για αλλεργίες ή διατροφικές ανάγκες. Τιμές σε ευρώ, χωρίς το σέρβις.',

  'gal.eyebrow': 'Φωτογραφίες', 'gal.title': 'Μια ματιά γύρω', 'gal.sub': 'Ο χώρος, η βεράντα και μερικά πιάτα. Πατήστε μια φωτογραφία.',

  'about.eyebrow': 'Η ιστορία μας', 'about.title': 'Λίγο απ’ όλα, δίπλα στη θάλασσα',
  'about.lead': 'Το Limen ξεκίνησε με μια απλή ιδέα — τα καλύτερα γεύματα είναι χωρίς βιασύνη, γενναιόδωρα και δεμένα με τον τόπο τους.',
  'about.p1': 'Η κουζίνα μας στηρίζεται στην κυπριακή ακτή: ψάρι του πρωινού, λαχανικά από κοντινούς παραγωγούς, βότανα και εσπεριδοειδή από τον κήπο. Ψήνουμε στα κάρβουνα, με καλό ελαιόλαδο, με ειλικρίνεια.',
  'about.p2': 'Ελάτε πεινασμένοι, παραγγείλετε λίγο απ’ όλα και μείνετε όσο θέλετε. Αυτή είναι όλη η φιλοσοφία.',
  'about.e1k': 'Εποχιακά', 'about.e1v': 'Μαγειρεύουμε ό,τι δίνει η εποχή και η ακτή — το μενού αλλάζει εβδομάδα με εβδομάδα.',
  'about.e2k': 'Παράκτια', 'about.e2v': 'Ψάρι από εδώ κοντά, ντόπιοι παραγωγοί, ελαιόλαδο από τη γειτονιά.',
  'about.e3k': 'Χωρίς βιασύνη', 'about.e3v': 'Μεγάλα μεσημέρια, κοινά πιάτα, χωρίς άγχος. Όπως τρώει η Μεσόγειος.',
  'about.hours': 'Ώρες λειτουργίας', 'about.come': 'Ελάτε να μας δείτε',
  'about.comeSub': 'Δεχόμαστε και χωρίς κράτηση, αλλά ένα τραπέζι δεν βλάπτει.',

  'faq.eyebrow': 'Καλό να ξέρετε', 'faq.title': 'Συχνές ερωτήσεις', 'faq.sub': 'Απαντά ο AI βοηθός μας, εκπαιδευμένος στο εστιατόριο. Ρωτήστε ο,τιδήποτε στο chat.',
  'faq.askMore': 'Ρωτήστε τον βοηθό',

  'contact.eyebrow': 'Κρατήσεις', 'contact.title': 'Κλείστε τραπέζι', 'contact.sub': 'Πείτε μας πότε θέλετε να έρθετε και θα επιβεβαιώσουμε τηλεφωνικά ή στο WhatsApp.',
  'contact.find': 'Πού θα μας βρείτε', 'contact.hours': 'Ώρες',
  'form.book': 'Κράτηση', 'form.general': 'Γενική ερώτηση',
  'form.name': 'Όνομα', 'form.phone': 'Τηλέφωνο', 'form.email': 'Email (προαιρετικό)',
  'form.date': 'Ημερομηνία', 'form.time': 'Ώρα', 'form.guests': 'Άτομα', 'form.select': 'Επιλογή',
  'form.msgRes': 'Κάτι να ξέρουμε; (αλλεργίες, περίσταση…)', 'form.msgGen': 'Το μήνυμά σας',
  'form.requestRes': 'Αίτημα κράτησης', 'form.sendMsg': 'Αποστολή', 'form.sending': 'Αποστολή…',
  'form.demoNote': 'Είναι demo — τίποτα δεν αποστέλλεται ή αποθηκεύεται.',
  'form.successTitle': 'Έτσι λειτουργεί!', 'form.successBody': 'Σε πραγματικό site αυτό θα έφτανε στο εστιατόριο με email και WhatsApp. Είναι demo — τίποτα δεν στάλθηκε.',

  'hours.d1': 'Δευτέρα – Πέμπτη', 'hours.d2': 'Παρασκευή – Σάββατο', 'hours.d3': 'Κυριακή',

  'footer.hours': 'Ώρες λειτουργίας', 'footer.visit': 'Επικοινωνία', 'footer.newsletter': 'Newsletter',
  'footer.newsletterSub': 'Εποχιακά μενού & εκδηλώσεις, πού και πού.', 'footer.subscribe': 'Εγγραφή',
  'footer.subscribed': 'Ευχαριστούμε! Είναι demo — τίποτα δεν στάλθηκε.', 'footer.email': 'Το email σας',
  'footer.rights': 'φανταστικό demo.', 'footer.legal': 'Όροι & Απόρρητο', 'footer.builtBy': 'Demo από',

  'cookie.title': 'Μια σύντομη σημείωση', 'cookie.body': 'Αυτό το demo δεν χρησιμοποιεί cookies παρακολούθησης. Αποθηκεύουμε τοπικά μόνο τη γλώσσα και ότι είδατε αυτό το μήνυμα.', 'cookie.learn': 'Μάθετε περισσότερα', 'cookie.accept': 'Εντάξει',
  'guard.toast': 'Είναι demo — κλήσεις, email και WhatsApp είναι ανενεργά. Κανένα πραγματικό κατάστημα δεν ειδοποιείται.',

  'badge.tip': 'Site με τεχνητή νοημοσύνη',

  'chat.header': 'Βοηθός Limen', 'chat.status': 'AI · απαντά άμεσα',
  'chat.greeting': 'Γεια! Είμαι ο βοηθός του Limen. Ρωτήστε για το μενού, τις ώρες ή κράτηση — είμαι εδώ 24/7.',
  'chat.greetingBack': 'Καλώς ήρθατε ξανά! Πώς να βοηθήσω — μενού, ώρες ή τραπέζι;',
  'chat.placeholder': 'Ρωτήστε για μενού, ώρες, κράτηση…',
  'chat.q.menu': 'Τι έχει το μενού;', 'chat.q.hours': 'Ώρες λειτουργίας;', 'chat.q.book': 'Κλείστε τραπέζι', 'chat.q.vegan': 'Vegan επιλογές;',
  'chat.r.menu': 'Σερβίρουμε εποχιακή μεσογειακή κουζίνα — μεζέδες, ψάρι από την ακτή, σχάρα και επιδόρπια. Τα κυρίως περίπου €16–26. Να σας δείξω όλο το μενού;',
  'chat.r.hours': 'Είμαστε ανοιχτά Δευ–Πεμ 12:00–23:00, Παρ–Σαβ 12:00–00:00, Κυρ 12:00–22:00. Να βοηθήσω με κράτηση;',
  'chat.r.book': 'Ευχαρίστως για κράτηση. Ποια ημέρα, ώρα και πόσα άτομα; Θα το περάσω στην ομάδα — ή χρησιμοποιήστε τη φόρμα κράτησης.',
  'chat.r.location': 'Θα μας βρείτε στη 17 Coastal Avenue, Λεμεσός — δίπλα στο νερό. Οδηγίες ή κράτηση;',
  'chat.r.vegan': 'Αρκετές — οι μεζέδες, η χωριάτικη, η μελιτζάνα, τα λαχανικά σχάρας και το κέικ πορτοκάλι-αμύγδαλο είναι χορτοφαγικά, αρκετά και vegan. Πείτε μου αλλεργίες και σας καθοδηγώ.',
  'chat.r.greeting': 'Γεια σας! Βοηθώ με μενού, ώρες, οδηγίες ή κράτηση. Τι θα θέλατε;',
  'chat.r.fallback': 'Καλή ερώτηση — σε πραγματικό site θα απαντούσα από τα δεδομένα του εστιατορίου. Είναι demo: αφήστε όνομα και τηλέφωνο και η ομάδα θα επικοινωνήσει.',
  'chat.leadPrompt': 'Πριν σας περάσω στην ομάδα — όνομα και τηλέφωνο για να επιβεβαιώσουν το τραπέζι;',
  'chat.leadName': 'Όνομα', 'chat.leadPhone': 'Τηλέφωνο', 'chat.leadCta': 'Αποστολή στην ομάδα →',
  'chat.leadDone': 'Ευχαριστούμε {name}! Σε πραγματικό site η ομάδα θα έπαιρνε τα στοιχεία και όλη τη συνομιλία. Είναι demo — τίποτα δεν στάλθηκε.',
  'chat.escalate': 'Συνέχεια στο WhatsApp', 'chat.transcript': 'Ένα αντίγραφο της συνομιλίας θα στελνόταν στο εστιατόριο ώστε να μη χαθεί καμία επαφή.',
  'chat.powered': 'AI βοηθός · demo',
}

export const DICT: Record<Locale, Dict> = { en, ru, el }
