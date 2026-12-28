import { PrismaClient, type ProductStatus } from "@prisma/client";

const prisma = new PrismaClient();
const EGP = (pounds: number) => Math.round(pounds * 100);

const categories = [
  { slug: "al3enaya-bel-bashra", name: "العناية بالبشرة", sortOrder: 1 },
  { slug: "el-makeup", name: "المكياج", sortOrder: 2 },
  { slug: "al3enaya-bel-sha3r", name: "العناية بالشعر", sortOrder: 3 },
  { slug: "el-3otour", name: "العطور", sortOrder: 4 },
];

type Seed = {
  slug: string; name: string; tagline: string; description: string; ingredients: string;
  howToUse: string; price: number; sale?: number; category: string; featured?: boolean;
  status?: ProductStatus; variantName: string;
  variants: { value: string; stock: number; delta?: number }[];
  reviews: { author: string; rating: number; body: string; daysAgo: number }[];
};

const products: Seed[] = [
  { slug: "vitamin-c-serum", name: "سيروم فيتامين سي المضيء", tagline: "تركيز ١٥٪ فيتامين سي — يوحّد اللون ويخفف آثار الحبوب",
    description: "سيروم خفيف سريع الامتصاص بتركيز ١٥٪ من فيتامين سي الثابت، مع فيروليك أسيد وفيتامين هـ. بيشتغل على توحيد لون البشرة وتخفيف البقع الداكنة وإعطاء نضارة واضحة من أول أسبوعين استخدام منتظم.",
    ingredients: "Aqua، Ascorbic Acid 15%، Ferulic Acid، Tocopherol، Sodium Hyaluronate، Panthenol، Glycerin.",
    howToUse: "٣ لقطات على بشرة نضيفة صباحًا قبل المرطب والواقي. ابدأي يوم و يوم أول أسبوعين لو بشرتك حساسة.",
    price: 420, sale: 355, category: "al3enaya-bel-bashra", featured: true, variantName: "الحجم",
    variants: [{ value: "30 مل", stock: 24 }, { value: "50 مل", stock: 6, delta: 120 }],
    reviews: [
      { author: "منة عبد الرحمن", rating: 5, body: "بقالي ٣ أسابيع بستخدمه والبقع الفاتحة خفت بشكل ملحوظ. مفيش لزوجة ومش بيلسع.", daysAgo: 4 },
      { author: "سارة ح.", rating: 5, body: "أحسن سيروم جربته في السعر ده، الملمس خفيف جدًا.", daysAgo: 12 },
      { author: "نورهان محمود", rating: 4, body: "نتيجة حلوة بس محتاج وقت، استخدمته شهر كامل.", daysAgo: 26 },
      { author: "دعاء س.", rating: 4, body: "ريحته خفيفة وبيتمتص بسرعة، بس الزجاجة صغيرة.", daysAgo: 41 },
    ] },
  { slug: "hydra-cream", name: "كريم مرطب هيالورونيك", tagline: "ترطيب ٤٨ ساعة بثلاث أوزان من الهيالورونيك",
    description: "كريم مرطب غني بثلاث جزيئات هيالورونيك بأوزان مختلفة، بيدخل طبقات البشرة كلها. مناسب للبشرة الجافة والحساسة، وخالي من العطور الصناعية.",
    ingredients: "Aqua، Glycerin، Sodium Hyaluronate، Ceramide NP، Squalane، Allantoin، Panthenol.",
    howToUse: "بعد التنظيف والتونر، حطي كمية بحجم حبة الفول على الوجه والرقبة صباحًا ومساءً.",
    price: 350, category: "al3enaya-bel-bashra", featured: true, variantName: "الحجم",
    variants: [{ value: "50 مل", stock: 18 }, { value: "100 مل", stock: 3, delta: 140 }],
    reviews: [
      { author: "هبة ك.", rating: 5, body: "بشرتي جافة جدًا في الشتا وده الوحيد اللي كفاني.", daysAgo: 6 },
      { author: "ياسمين ع.", rating: 5, body: "خفيف ومش بيسد المسام، وبستخدمه تحت المكياج.", daysAgo: 18 },
      { author: "مي طارق", rating: 4, body: "كويس جدًا بس نفسي العلبة تبقى أكبر.", daysAgo: 33 },
    ] },
  { slug: "rose-toner", name: "تونر ماء الورد", tagline: "ماء ورد مقطر — يهدّي الاحمرار ويجهّز البشرة",
    description: "تونر بدون كحول بماء ورد مقطر ومستخلص الشاي الأخضر، بيوازن حموضة البشرة بعد الغسيل ويقلل الاحمرار.",
    ingredients: "Rosa Damascena Flower Water، Camellia Sinensis Extract، Glycerin، Panthenol.",
    howToUse: "رشي على قطن أو مباشرة على الوجه بعد الغسول، قبل السيروم.",
    price: 220, category: "al3enaya-bel-bashra", variantName: "الحجم",
    variants: [{ value: "200 مل", stock: 30 }],
    reviews: [
      { author: "أميرة ح.", rating: 5, body: "ريحة الورد طبيعية ومش مزعجة، وبيهدي الاحمرار.", daysAgo: 9 },
      { author: "شيماء ر.", rating: 4, body: "حلو جدًا في الصيف، بحطه في التلاجة.", daysAgo: 22 },
    ] },
  { slug: "clay-mask", name: "ماسك الطين الوردي", tagline: "تنظيف عميق للمسام بدون تنشيف",
    description: "ماسك طين وردي بالكاولين والجلسرين، بيشيل الدهون الزايدة من المسام ويسيب البشرة ناعمة من غير شد.",
    ingredients: "Kaolin، Pink Clay، Glycerin، Aloe Barbadensis Leaf Juice، Niacinamide.",
    howToUse: "طبقة متوسطة على بشرة نضيفة، سيبيه ١٠ دقايق، اشطفيه بماء فاتر. مرة أو مرتين في الأسبوع.",
    price: 310, category: "al3enaya-bel-bashra", variantName: "الحجم",
    variants: [{ value: "75 مل", stock: 12 }],
    reviews: [
      { author: "رانيا م.", rating: 5, body: "بعد كل استخدام بشرتي بتبقى نضيفة جدًا والمسام باينة أصغر.", daysAgo: 15 },
      { author: "إيمان ص.", rating: 3, body: "كويس بس بجف بسرعة، محتاج كمية أكبر.", daysAgo: 30 },
    ] },
  { slug: "sunscreen-spf50", name: "واقي شمس يومي SPF 50", tagline: "حماية عالية بملمس خفيف من غير طبقة بيضا",
    description: "واقي شمس واسع الطيف SPF 50 / PA++++ بملمس جل كريمي، مفيش طبقة بيضا على البشرة الغامقة، ومناسب تحت المكياج.",
    ingredients: "Aqua، Tinosorb S، Uvinul A Plus، Niacinamide، Glycerin، Tocopherol.",
    howToUse: "كمية إصبعين لكل الوش والرقبة كل صباح، وكرري كل ساعتين لو في الشمس.",
    price: 390, category: "al3enaya-bel-bashra", featured: true, variantName: "الحجم",
    variants: [{ value: "50 مل", stock: 21 }, { value: "100 مل", stock: 4, delta: 160 }],
    reviews: [
      { author: "منال أ.", rating: 5, body: "أخيرًا واقي مش بيسيب أثر أبيض على بشرتي.", daysAgo: 3 },
      { author: "سلمى ي.", rating: 5, body: "ملمسه حلو جدًا وتحت المكياج مش بيلف.", daysAgo: 11 },
      { author: "نجلاء ف.", rating: 4, body: "ممتاز بس محتاج إعادة وضع في الصيف.", daysAgo: 28 },
    ] },
  { slug: "gentle-cleanser", name: "غسول لطيف للوجه", tagline: "غسول يومي بدرجة حموضة متوازنة — مش بينشف",
    description: "غسول جل لطيف بمواد تنظيف لطيفة على البشرة، بينضف بدون ما يشيل الزيوت الطبيعية.",
    ingredients: "Aqua، Sodium Cocoyl Glycinate، Glycerin، Allantoin، Centella Asiatica Extract.",
    howToUse: "دلكي على بشرة مبللة ٣٠ ثانية واشطفي. صباحًا ومساءً.",
    price: 260, category: "al3enaya-bel-bashra", variantName: "الحجم",
    variants: [{ value: "150 مل", stock: 26 }],
    reviews: [
      { author: "آية ح.", rating: 5, body: "بشرتي حساسة وده الوحيد اللي مرتحته.", daysAgo: 7 },
      { author: "هند ع.", rating: 4, body: "بينضف كويس من غير شد.", daysAgo: 19 },
    ] },
  { slug: "matte-lipstick", name: "أحمر شفاه مطفي", tagline: "لون غني بثبات ٨ ساعات — مش بينشف الشفايف",
    description: "أحمر شفاه بملمس مطفي خفيف، فيه زبدة شيا وفيتامين هـ، فبيثبت من غير ما يشقق الشفايف. متوفر تلات درجات.",
    ingredients: "Dimethicone، Shea Butter، Tocopheryl Acetate، Iron Oxides، Carmine.",
    howToUse: "حطي من منتصف الشفايف للخارج، ولو عايزة ثبات أكتر استخدمي قلم تحديد قبله.",
    price: 195, category: "el-makeup", featured: true, variantName: "الدرجة",
    variants: [{ value: "روزي", stock: 16 }, { value: "تيراكوتا", stock: 9 }, { value: "نود", stock: 2 }],
    reviews: [
      { author: "سارة ح.", rating: 5, body: "اللون زي الصورة بالظبط وثابت طول اليوم.", daysAgo: 5 },
      { author: "فاطمة ر.", rating: 5, body: "درجة التيراكوتا تحفة مع البشرة السمرا.", daysAgo: 14 },
      { author: "ريم ن.", rating: 4, body: "ثابت فعلًا بس محتاج ترطيب شفايف قبله.", daysAgo: 25 },
      { author: "بسنت ك.", rating: 5, body: "طلبت تاني، الدرجة النود بتليق على كل حاجة.", daysAgo: 39 },
    ] },
  { slug: "lash-mascara", name: "ماسكارا كثافة وطول", tagline: "فرشاة مخروطية — كثافة من غير تكتل",
    description: "ماسكارا بتركيبة مقاومة للماء خفيفة، بتدي كثافة وطول من غير تكتل، وسهلة الإزالة بالغسول.",
    ingredients: "Aqua، Beeswax، Carnauba Wax، Panthenol، Iron Oxides.",
    howToUse: "مرري الفرشاة من جذور الرموش للأطراف بحركة متعرجة، طبقتين كفاية.",
    price: 240, category: "el-makeup", variantName: "اللون",
    variants: [{ value: "أسود", stock: 20 }, { value: "بني", stock: 7 }],
    reviews: [
      { author: "لمياء س.", rating: 5, body: "مش بتعمل تكتل خالص وبتطول الرموش فعلًا.", daysAgo: 8 },
      { author: "عبير م.", rating: 4, body: "حلوة جدًا بس محتاجة مزيل مكياج زيتي.", daysAgo: 21 },
    ] },
  { slug: "shadow-palette", name: "باليت ظلال ١٢ لون", tagline: "درجات ترابية ووردية — مات وشيمر",
    description: "باليت ١٢ لون بدرجات ترابية ووردية، فيها المات والشيمر، بخامة ناعمة سهلة الدمج وثبات كويس بدون فلول.",
    ingredients: "Talc، Mica، Dimethicone، Magnesium Stearate، Iron Oxides، Titanium Dioxide.",
    howToUse: "ابدأي بالدرجة الفاتحة على كل الجفن، وبعدها الدرجة الأغمق على الزاوية الخارجية وادمجي.",
    price: 520, sale: 449, category: "el-makeup", variantName: "التشكيلة",
    variants: [{ value: "النسخة الأساسية", stock: 8 }],
    reviews: [
      { author: "نورا ح.", rating: 5, body: "الدرجات كلها مستخدمة، مفيش لون زيادة.", daysAgo: 10 },
      { author: "مروة ع.", rating: 4, body: "الدمج حلو بس الشيمر بيتناثر شوية.", daysAgo: 24 },
      { author: "سلمى ج.", rating: 5, body: "أحلى باليت اشتريته السنة دي.", daysAgo: 36 },
    ] },
  { slug: "liquid-foundation", name: "كريم أساس سائل", tagline: "تغطية متوسطة قابلة للبناء — لمعة طبيعية",
    description: "كريم أساس خفيف بتغطية متوسطة، بيبان زي البشرة نفسها مش طبقة. متوفر ٤ درجات من الفاتح للغامق.",
    ingredients: "Aqua، Cyclopentasiloxane، Glycerin، Titanium Dioxide، Iron Oxides، Niacinamide.",
    howToUse: "نقطة على كل خد وواحدة على الجبهة، وادمجي بإسفنجة مبللة.",
    price: 480, category: "el-makeup", variantName: "الدرجة",
    variants: [{ value: "فاتح", stock: 11 }, { value: "متوسط", stock: 14 }, { value: "قمحي", stock: 5 }, { value: "غامق", stock: 0 }],
    reviews: [
      { author: "دينا م.", rating: 4, body: "تغطيته حلوة وخفيف على البشرة، بس محتاج بودرة.", daysAgo: 13 },
      { author: "شروق أ.", rating: 5, body: "لقيت درجتي أخيرًا.", daysAgo: 27 },
    ] },
  { slug: "lip-balm", name: "بلسم شفاه مغذي", tagline: "زبدة شيا وفيتامين هـ — ترطيب طول اليوم",
    description: "بلسم شفاه بزبدة الشيا وزيت الجوجوبا، بيرطب ويرمم الشفايف الجافة، بلمعة خفيفة جدًا.",
    ingredients: "Shea Butter، Jojoba Oil، Tocopherol، Candelilla Wax.",
    howToUse: "حطيه على الشفايف كل ما تحسي بجفاف، وقبل النوم طبقة أتخن.",
    price: 110, category: "el-makeup", variantName: "الطعم",
    variants: [{ value: "فانيلا", stock: 40 }, { value: "ورد", stock: 33 }],
    reviews: [
      { author: "هدى ر.", rating: 5, body: "بستخدمه كل يوم وبقى أساسي في الشنطة.", daysAgo: 2 },
      { author: "أمنية س.", rating: 4, body: "كويس جدًا بس بيخلص بسرعة.", daysAgo: 17 },
    ] },
  { slug: "argan-hair-oil", name: "زيت شعر بالأركان", tagline: "أركان مغربي ١٠٠٪ — يقلل التقصف ويلمّع",
    description: "زيت أركان خالص معصور على البارد، بيغذي الأطراف الجافة ويقلل التقصف، وخفيف على الشعر مش بيثقلّه.",
    ingredients: "Argania Spinosa Kernel Oil، Simmondsia Chinensis Seed Oil، Tocopherol.",
    howToUse: "قطرتين على الأطراف بعد الاستحمام، أو كمية صغيرة على الشعر الناشف لتنعيم الأطراف.",
    price: 280, category: "al3enaya-bel-sha3r", featured: true, variantName: "الحجم",
    variants: [{ value: "100 مل", stock: 19 }],
    reviews: [
      { author: "ولاء ح.", rating: 5, body: "شعري كان مقصف من الصبغة والزيت ده رجّعه.", daysAgo: 6 },
      { author: "شيرين م.", rating: 5, body: "ريحته خفيفة ومش بيسيب دهون.", daysAgo: 20 },
      { author: "بسمة ك.", rating: 4, body: "حلو بس القطارة محتاجة تتحسن.", daysAgo: 34 },
    ] },
  { slug: "hair-mask", name: "ماسك شعر بالكيراتين", tagline: "ترميم عميق للشعر المصبوغ والتالف",
    description: "ماسك شعر بالكيراتين المتحلل وزبدة المانجو، بيرمم الألياف التالفة ويسهل التسريح من أول استخدام.",
    ingredients: "Aqua، Hydrolyzed Keratin، Mangifera Indica Seed Butter، Behentrimonium Chloride، Panthenol.",
    howToUse: "بعد الشامبو، وزعي على الشعر من النص للأطراف، سيبيه ٥ دقايق واشطفيه.",
    price: 340, category: "al3enaya-bel-sha3r", variantName: "الحجم",
    variants: [{ value: "250 مل", stock: 13 }],
    reviews: [
      { author: "غادة ن.", rating: 5, body: "شعري ناعم جدًا بعد أول استخدام.", daysAgo: 12 },
      { author: "سناء ل.", rating: 4, body: "نتيجة حلوة بس محتاج كمية كبيرة.", daysAgo: 29 },
    ] },
  { slug: "eau-de-parfum", name: "عطر روقا الأصلي", tagline: "فانيليا وعنبر وخشب الصندل — ثبات ٦ ساعات",
    description: "عطر شرقي دافي بفانيليا وعنبر وخشب الصندل، مع لمسة ورد في المقدمة. مناسب للمساء والمناسبات.",
    ingredients: "Alcohol Denat، Parfum، Aqua، Benzyl Salicylate، Linalool.",
    howToUse: "رشة على الرسغ والرقبة من مسافة ١٥ سم، من غير فرك.",
    price: 750, sale: 690, category: "el-3otour", featured: true, variantName: "الحجم",
    variants: [{ value: "50 مل", stock: 9 }, { value: "100 مل", stock: 3, delta: 260 }],
    reviews: [
      { author: "جيهان ع.", rating: 5, body: "ريحته راقية وثابتة، وكل مرة حد يسألني عليه.", daysAgo: 4 },
      { author: "رشا ط.", rating: 4, body: "حلو جدًا في الشتا، خفيف شوية في الصيف.", daysAgo: 16 },
      { author: "إسراء م.", rating: 5, body: "يستاهل السعر، والتغليف جميل.", daysAgo: 31 },
    ] },
  { slug: "night-repair-oil", name: "زيت إصلاح ليلي للوجه", tagline: "روزيباري وسمك الورد — تغذية ليلية للبشرة الجافة",
    description: "زيت وجه ليلي بخلاصة الروزيباري وزيت بذور الورد، بيعيد بناء حاجز البشرة أثناء النوم.",
    ingredients: "Rosa Canina Seed Oil، Squalane، Retinyl Palmitate، Tocopherol.",
    howToUse: "٤ قطرات على بشرة نظيفة قبل النوم، بعد المرطب.",
    price: 365, category: "al3enaya-bel-bashra", status: "DRAFT", variantName: "الحجم",
    variants: [{ value: "30 مل", stock: 0 }],
    reviews: [] },
];

async function main() {
  await prisma.review.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  const categoryIds = new Map<string, string>();
  for (const category of categories) {
    const created = await prisma.category.create({ data: category });
    categoryIds.set(category.slug, created.id);
  }

  for (const [index, seed] of products.entries()) {
    await prisma.product.create({
      data: {
        slug: seed.slug, name: seed.name, tagline: seed.tagline, description: seed.description,
        ingredients: seed.ingredients, howToUse: seed.howToUse,
        priceMinor: EGP(seed.price), salePriceMinor: seed.sale ? EGP(seed.sale) : null,
        status: seed.status ?? "PUBLISHED", featured: seed.featured ?? false,
        categoryId: categoryIds.get(seed.category)!,
        createdAt: new Date(Date.now() - index * 36 * 3600 * 1000),
        images: { create: [1, 2, 3].map((n, position) => ({ url: `/products/${seed.slug}-${n}.jpg`, alt: `${seed.name} — صورة ${n}`, position })) },
        variants: { create: seed.variants.map((variant, position) => ({
          name: seed.variantName, value: variant.value,
          sku: `RQ-${seed.slug.toUpperCase().slice(0, 8)}-${position + 1}`,
          stock: variant.stock, priceDeltaMinor: EGP(variant.delta ?? 0), position })) },
        reviews: { create: seed.reviews.map((review) => ({
          authorName: review.author, rating: review.rating, body: review.body,
          createdAt: new Date(Date.now() - review.daysAgo * 24 * 3600 * 1000) })) },
      },
    });
  }

  console.log("seeded", {
    categories: await prisma.category.count(),
    products: await prisma.product.count(),
    images: await prisma.productImage.count(),
    variants: await prisma.productVariant.count(),
    reviews: await prisma.review.count(),
  });
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
