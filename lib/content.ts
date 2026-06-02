import type { Locale } from './i18n/dictionaries'

type L = Record<Locale, string>
const L = (en: string, ru: string, el: string): L => ({ en, ru, el })

const U = (id: string, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`

export const IMAGES = {
  heroInterior: U('photo-1414235077428-338989a2e8c0', 2400),
  storyTable: U('photo-1528712306091-ed0763094c98', 1400),
  ctaSpread: U('photo-1504674900247-0877df9cc836', 2000),
  aboutHero: U('photo-1517248135467-4c7edcad34c4', 2000),
}

export const GALLERY: string[] = [
  U('photo-1504674900247-0877df9cc836'),
  U('photo-1414235077428-338989a2e8c0'),
  U('photo-1476224203421-9ac39bcb3327'),
  U('photo-1540189549336-e6e99c3679fe'),
  U('photo-1467003909585-2f8a72700288'),
  U('photo-1528712306091-ed0763094c98'),
  U('photo-1559339352-11d035aa65de'),
  U('photo-1551183053-bf91a1d81141'),
  U('photo-1424847651672-bf20a4b0982b'),
]

export interface Dish { name: L; desc: L; price: number }
export interface MenuSection { name: L; note?: L; items: Dish[] }

export const MENU: MenuSection[] = [
  {
    name: L('Mezze & Starters', 'Мезе и закуски', 'Μεζέδες & Ορεκτικά'),
    items: [
      { name: L('Grilled Halloumi', 'Жареный халуми', 'Χαλούμι σχάρας'), desc: L('Honey, oregano, toasted sesame', 'Мёд, орегано, кунжут', 'Μέλι, ρίγανη, σουσάμι'), price: 8.5 },
      { name: L('Smoked Aubergine', 'Копчёный баклажан', 'Καπνιστή μελιτζάνα'), desc: L('Olive oil, warm pita', 'Оливковое масло, тёплая пита', 'Ελαιόλαδο, ζεστή πίτα'), price: 7 },
      { name: L('Octopus Carpaccio', 'Карпаччо из осьминога', 'Καρπάτσιο χταπόδι'), desc: L('Lemon, capers, chilli', 'Лимон, каперсы, чили', 'Λεμόνι, κάπαρη, τσίλι'), price: 14 },
      { name: L('Village Salad', 'Деревенский салат', 'Χωριάτικη σαλάτα'), desc: L('Tomato, olives, feta, vinaigrette', 'Томаты, оливки, фета', 'Ντομάτα, ελιές, φέτα'), price: 9 },
      { name: L('Dolmades', 'Долмадес', 'Ντολμάδες'), desc: L('Vine leaves, herbed rice, yoghurt', 'Виноградные листья, рис, йогурт', 'Αμπελόφυλλα, ρύζι, γιαούρτι'), price: 8 },
    ],
  },
  {
    name: L('From the Sea', 'Из моря', 'Από τη θάλασσα'),
    note: L('Landed daily on the Limassol coast', 'Свежий улов каждый день', 'Φρέσκο ψάρι κάθε μέρα'),
    items: [
      { name: L('Whole Sea Bream', 'Дорада целиком', 'Τσιπούρα ολόκληρη'), desc: L('Charcoal-grilled, lemon, sea herbs', 'На углях, лимон, травы', 'Στα κάρβουνα, λεμόνι, βότανα'), price: 24 },
      { name: L('Grilled Prawns', 'Креветки на гриле', 'Γαρίδες σχάρας'), desc: L('Garlic, parsley, ouzo butter', 'Чеснок, петрушка, узо', 'Σκόρδο, μαϊντανός, ούζο'), price: 22 },
      { name: L('Calamari', 'Кальмары', 'Καλαμάρι'), desc: L('Lightly fried, smoked paprika aioli', 'Жареные, паприка-айоли', 'Τηγανητό, αϊόλι πάπρικας'), price: 16 },
      { name: L('Seafood Linguine', 'Лингвини с морепродуктами', 'Λιγκουίνι θαλασσινών'), desc: L('Prawns, mussels, clams, white wine', 'Креветки, мидии, вино', 'Γαρίδες, μύδια, λευκό κρασί'), price: 21 },
    ],
  },
  {
    name: L('From the Grill', 'С гриля', 'Από τη σχάρα'),
    items: [
      { name: L('Lamb Chops', 'Бараньи отбивные', 'Παϊδάκια'), desc: L('Rosemary, lemon, sea salt', 'Розмарин, лимон, соль', 'Δεντρολίβανο, λεμόνι, αλάτι'), price: 26 },
      { name: L('Beef Souvla', 'Говяжья сувла', 'Σούβλα μοσχαρίσια'), desc: L('Slow-grilled, flatbread, tzatziki', 'На вертеле, лепёшка, дзадзики', 'Σιγοψημένη, πίτα, τζατζίκι'), price: 23 },
      { name: L('Chicken Souvlaki', 'Куриный сувлаки', 'Σουβλάκι κοτόπουλο'), desc: L('Citrus-marinated, pita, pickles', 'В маринаде, пита, пикули', 'Μαριναρισμένο, πίτα, τουρσί'), price: 16 },
      { name: L('Pork Belly', 'Свиная грудинка', 'Πανσέτα'), desc: L('Crisp, honey-mustard glaze', 'Хрустящая, мёд-горчица', 'Τραγανή, μέλι-μουστάρδα'), price: 19 },
    ],
  },
  {
    name: L('Sides', 'Гарниры', 'Συνοδευτικά'),
    items: [
      { name: L('Lemon Potatoes', 'Картофель с лимоном', 'Πατάτες λεμονάτες'), desc: L('Oregano, olive oil', 'Орегано, оливковое масло', 'Ρίγανη, ελαιόλαδο'), price: 5 },
      { name: L('Grilled Vegetables', 'Овощи на гриле', 'Λαχανικά σχάρας'), desc: L('Seasonal, balsamic', 'Сезонные, бальзамик', 'Εποχιακά, βαλσάμικο'), price: 6 },
      { name: L('Pita & Dips', 'Пита и соусы', 'Πίτα & ντιπ'), desc: L('Tzatziki, taramasalata', 'Дзадзики, тарамасалата', 'Τζατζίκι, ταραμοσαλάτα'), price: 5 },
    ],
  },
  {
    name: L('Desserts', 'Десерты', 'Επιδόρπια'),
    items: [
      { name: L('Baklava', 'Пахлава', 'Μπακλαβάς'), desc: L('Filo, walnuts, honey, pistachio', 'Фило, орехи, мёд', 'Φύλλο, καρύδια, μέλι'), price: 7 },
      { name: L('Loukoumades', 'Лукумадес', 'Λουκουμάδες'), desc: L('Honey doughnuts, ice cream', 'Пончики с мёдом, мороженое', 'Λουκουμάδες, παγωτό'), price: 6 },
      { name: L('Orange & Almond Cake', 'Апельсиново-миндальный пирог', 'Κέικ πορτοκάλι-αμύγδαλο'), desc: L('Citrus syrup, mascarpone', 'Цитрусовый сироп, маскарпоне', 'Σιρόπι, μασκαρπόνε'), price: 7 },
      { name: L('Affogato', 'Аффогато', 'Affogato'), desc: L('Vanilla gelato, hot espresso', 'Джелато, эспрессо', 'Παγωτό, ζεστός espresso'), price: 6 },
    ],
  },
]

export interface Review { name: L; quote: L }
export const REVIEWS: Review[] = [
  { name: L('Diner · Limassol', 'Гость · Лимасол', 'Επισκέπτης · Λεμεσός'), quote: L('The grilled sea bream was faultless and the terrace at sunset is something else. Our favourite spot on the coast.', 'Дорада на гриле безупречна, а терраса на закате — нечто особенное. Наше любимое место на побережье.', 'Η τσιπούρα ήταν άψογη και η βεράντα στο ηλιοβασίλεμα κάτι ξεχωριστό. Το αγαπημένο μας στην ακτή.') },
  { name: L('Diner · Nicosia', 'Гость · Никосия', 'Επισκέπτης · Λευκωσία'), quote: L('Came for a birthday — the mezze kept coming and every plate was beautiful. Warm service, not fussy.', 'Отмечали день рождения — мезе несли без остановки, каждое блюдо красивое. Тёплый сервис.', 'Ήρθαμε για γενέθλια — οι μεζέδες δεν σταματούσαν και κάθε πιάτο πανέμορφο. Ζεστή εξυπηρέτηση.') },
  { name: L('Visitor · UK', 'Гость · Великобритания', 'Επισκέπτης · Η.Β.'), quote: L('Found it on our last night in Cyprus and wished we’d come sooner. Proper Mediterranean cooking, generous and unhurried.', 'Нашли в последний вечер на Кипре и пожалели, что не раньше. Настоящая средиземноморская кухня.', 'Το βρήκαμε το τελευταίο βράδυ και ευχηθήκαμε να είχαμε έρθει νωρίτερα. Αυθεντική μεσογειακή κουζίνα.') },
]

export interface Faq { q: L; a: L }
export const FAQ: Faq[] = [
  { q: L('Do you take reservations?', 'Вы принимаете бронирования?', 'Δέχεστε κρατήσεις;'), a: L('Yes — online through this site, or by phone and WhatsApp. Walk-ins are welcome too, subject to availability.', 'Да — онлайн на сайте, по телефону и в WhatsApp. Без брони тоже рады, по наличию мест.', 'Ναι — online, τηλεφωνικά και στο WhatsApp. Δεχόμαστε και χωρίς κράτηση, βάσει διαθεσιμότητας.') },
  { q: L('Do you have vegetarian and vegan dishes?', 'Есть вегетарианские и веганские блюда?', 'Έχετε χορτοφαγικά και vegan πιάτα;'), a: L('Plenty. Most mezze, salads and grilled vegetables are vegetarian, and several are vegan. Just tell us any requirements.', 'Достаточно. Большинство мезе, салатов и овощей вегетарианские, часть веганская. Сообщите о пожеланиях.', 'Αρκετά. Οι περισσότεροι μεζέδες, σαλάτες και λαχανικά είναι χορτοφαγικά, αρκετά και vegan. Πείτε μας τις ανάγκες σας.') },
  { q: L('Can you cater for allergies?', 'Учитываете аллергии?', 'Καλύπτετε αλλεργίες;'), a: L('Yes — let us know when booking or on arrival and the kitchen will adapt dishes wherever possible.', 'Да — сообщите при брони или по приходу, кухня адаптирует блюда по возможности.', 'Ναι — ενημερώστε μας κατά την κράτηση ή με την άφιξη και η κουζίνα θα προσαρμόσει τα πιάτα.') },
  { q: L('Is there parking nearby?', 'Есть парковка рядом?', 'Υπάρχει πάρκινγκ κοντά;'), a: L('There’s street parking along the coast and a public car park a two-minute walk away.', 'Парковка вдоль побережья и общественная стоянка в двух минутах ходьбы.', 'Στάθμευση κατά μήκος της ακτής και δημόσιο πάρκινγκ δύο λεπτά με τα πόδια.') },
  { q: L('Are children welcome?', 'Можно с детьми?', 'Είναι ευπρόσδεκτα τα παιδιά;'), a: L('Absolutely — we’re family-friendly, with high chairs and a relaxed terrace that suits all ages.', 'Конечно — мы дружелюбны к семьям, есть детские стулья и спокойная терраса.', 'Φυσικά — είμαστε φιλικοί προς οικογένειες, με καρεκλάκια και χαλαρή βεράντα.') },
  { q: L('Do you host private events?', 'Проводите частные мероприятия?', 'Φιλοξενείτε ιδιωτικές εκδηλώσεις;'), a: L('We do — the terrace is lovely for groups and celebrations. Ask the team and we’ll put something together.', 'Да — терраса прекрасна для групп и торжеств. Спросите команду, мы всё организуем.', 'Ναι — η βεράντα είναι ιδανική για παρέες και γιορτές. Ρωτήστε μας και θα τα κανονίσουμε.') },
]
