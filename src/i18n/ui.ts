/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  TRANSLATIONS — English and Simplified Chinese
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Every visible string lives here. To add a page, add its keys to BOTH `en`
 *  and `zh` — the parity check at the bottom of this file fails type-checking
 *  if an English key has no Chinese counterpart.
 *
 *  Prose written in Alice’s own voice is marked in comments. The Chinese
 *  rendering of those passages is a translation awaiting her review; the
 *  Chinese About page carries a visible notice saying so.
 */

export const languages = {
  en: 'English',
  zh: '中文',
} as const;

export const defaultLang = 'en' as const;
export type Lang = keyof typeof languages;

/** `lang` attribute + hreflang value for each locale. */
export const htmlLang: Record<Lang, string> = {
  en: 'en-US',
  zh: 'zh-Hans',
};

export const ui = {
  en: {
    // ── Meta ────────────────────────────────────────────────────────────────
    'meta.home.title': 'Alice Zhang Therapy | Therapist in Irvine, California',
    'meta.home.description':
      'Warm, collaborative therapy for individuals and couples in Irvine, California. Anxiety, trauma, relationships and life transitions — in English and Mandarin.',
    'meta.about.title': 'About Alice | Alice Zhang Therapy',
    'meta.about.description':
      'Meet Alice Zhang, a therapist in Irvine, California working with individuals and couples. Her background, approach and what to expect from a first session.',
    'meta.services.title': 'Services | Alice Zhang Therapy',
    'meta.services.description':
      'Individual and couples therapy for anxiety, trauma, PTSD, women’s issues, depression and life transitions. CBT, EMDR, EFT, Gottman Method and attachment-based approaches.',
    'meta.contact.title': 'Contact & Scheduling | Alice Zhang Therapy',
    'meta.contact.description':
      'Find your insurance and book with Alice Zhang through Headway, Rula or Grow Therapy, or arrange private pay sessions directly.',

    // ── Navigation ──────────────────────────────────────────────────────────
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'nav.blog': 'Blog',
    'nav.cta': 'Schedule a Consultation',
    'nav.menu': 'Menu',
    'nav.close': 'Close menu',
    'nav.langLabel': 'Language',
    'nav.skip': 'Skip to main content',

    // ── Hero ────────────────────────────────────────────────────────────────
    'hero.eyebrow': 'Therapist · Irvine, California',
    'hero.heading': 'A Space to Feel Heard.',
    // Adapted from Alice’s own writing.
    'hero.intro':
      'I’m Alice Zhang, a therapist working with individuals and couples through anxiety, trauma, relationship difficulties and life transitions. Sessions are available in English and Mandarin.',
    'hero.voice':
      'Starting therapy can feel vulnerable, and I want you to feel comfortable being yourself in our work together.',
    'hero.ctaPrimary': 'Get Started',
    'hero.ctaSecondary': 'More About Me',
    'hero.portraitAlt': 'Portrait of Alice Zhang',
    'hero.portraitPlaceholder': 'Professional portrait',
    'hero.portraitHint': '[TODO: add portrait photo]',

    // ── Services overview (Home) ────────────────────────────────────────────
    'services.eyebrow': 'How I can help',
    'services.heading': 'Therapy shaped around what you are carrying',
    'services.lede':
      'I work with adults, one to one and as couples. Every person arrives with their own history and their own pace.',
    'services.cta': 'Explore Services',
    'services.focusLabel': 'Areas of focus',

    // ── Care types ──────────────────────────────────────────────────────────
    'careType.individual.name': 'Individual Therapy',
    'careType.individual.desc':
      'One to one work on anxiety, trauma, self-doubt and the patterns that keep repeating — at a pace that feels right for you.',
    'careType.couples.name': 'Couples Therapy',
    'careType.couples.desc':
      'A steady space for couples who feel stuck in painful cycles and long for closeness, drawing on the Gottman Method.',

    // ── Specialties ─────────────────────────────────────────────────────────
    'specialty.anxiety.name': 'Anxiety',
    'specialty.anxiety.desc':
      'For the worry that will not switch off, and the overwhelm that makes ordinary things feel heavy.',
    'specialty.womens.name': 'Women’s Issues',
    'specialty.womens.desc':
      'Identity, expectation, boundaries and the particular pressures women carry at different stages of life.',
    'specialty.trauma.name': 'Trauma',
    'specialty.trauma.desc':
      'A safe, compassionate space for healing from experiences that still shape how you see yourself.',
    'specialty.ptsd.name': 'PTSD',
    'specialty.ptsd.desc':
      'Structured, evidence-based support including EMDR for post-traumatic stress.',
    'specialty.depression.name': 'Depression',
    'specialty.depression.desc':
      'When disconnection and heaviness make it hard to reach for the things that used to help.',
    'specialty.stress.name': 'Stress Management',
    'specialty.stress.desc':
      'Practical, sustainable ways to carry what you are carrying without running yourself down.',
    'specialty.cultural.name': 'Cultural & Ethnic Issues',
    'specialty.cultural.desc':
      'Bicultural and immigrant experiences — language, family expectation, and belonging in more than one place.',

    // ── Insurance & payment ─────────────────────────────────────────────────
    'insurance.eyebrow': 'Insurance & payment',
    'insurance.heading': 'Find your plan, find where to book',
    'insurance.lede':
      'Scheduling runs through the platform that handles your insurance. Find your plan below and it will take you straight to the right place.',
    'insurance.acceptedVia': 'Plans accepted',
    'insurance.bookOn': 'Book through',
    'insurance.contactDirect': 'Contact Alice Directly',
    'insurance.privatePayHeading': 'Private Pay / Other Insurance',
    'insurance.rateIndividual': 'Individual sessions',
    'insurance.rateCouples': 'Couples sessions',
    'insurance.slidingScale': 'Sliding scale',
    'insurance.slidingScaleBody': 'Available for eligible clients. Please inquire for details.',
    'insurance.unsureHeading': 'Not sure which plan you have?',
    'insurance.unsureBody':
      'That is very common, and you do not need to work it out alone. Get in touch with your insurer’s name and I will point you to the right place to book.',
    'insurance.unsureCta': 'Ask about coverage',

    // ── Credentials ─────────────────────────────────────────────────────────
    'credentials.eyebrow': 'Credentials',
    'credentials.heading': 'Qualifications and licensure',
    'credentials.title': 'Professional title',
    'credentials.license': 'Licence number',
    'credentials.licenseType': 'Licence type',
    'credentials.licenseIn': 'Licensed in',
    'credentials.experience': 'Years of experience',
    'credentials.education': 'Training',
    'credentials.languages': 'Languages spoken',
    'credentials.affiliations': 'Professional affiliations',
    'credentials.verify': 'Verified profiles',
    'credentials.verifyNote': 'Licensure can be independently confirmed through these directories.',

    // ── Closing CTA ─────────────────────────────────────────────────────────
    'cta.heading': 'You do not have to have the words ready.',
    'cta.body':
      'Many people arrive unsure how to begin, and that is a perfectly good place to start from. When you are ready, I would be glad to hear from you.',
    'cta.primary': 'Schedule a Consultation',
    'cta.secondary': 'Contact',

    // ── About page ──────────────────────────────────────────────────────────
    // The prose in this block is Alice’s own writing, lightly de-duplicated.
    'about.eyebrow': 'About',
    'about.heading': 'Great to meet you!',
    'about.intro':
      'Hi! If you’re here, you might be wondering whether therapy, and whether I could be a good fit.',
    'about.p1':
      'I work with individuals and couples who feel weighed down by past experiences and notice certain patterns keep repeating — often in relationships, or in how they relate to themselves. Many people come to therapy feeling overwhelmed or disconnected, and wondering why change feels so hard even when they’re trying their best.',
    'about.quote':
      'We take things one step at a time, gently exploring what’s beneath the surface while staying grounded in what feels most supportive for you.',
    'about.p2':
      'In therapy, I offer a warm, compassionate space where you don’t have to perform, have everything figured out, or move at any particular pace. I believe healing begins when you feel safe enough to be yourself and supported enough to not carry everything alone.',
    'about.approachHeading': 'My approach to therapy',
    'about.approachBody':
      'My approach is collaborative and tailored to you, using evidence-based methods like CBT, EMDR, EFT, the Gottman Method and attachment-based therapy to support meaningful, lasting change.',
    'about.firstSessionHeading': 'What you can expect from me',
    'about.firstSessionBody':
      'Our first session is simply a chance for us to sit down and get a sense of what you’ve been carrying. You might share a bit about what led you to reach out, or what’s been feeling hardest lately. As we talk, we’ll also notice whether working together feels supportive and like a good fit.',
    'about.strengthsHeading': 'Strengths',
    'about.strengthsBody':
      'I approach therapy with an open heart, drawing from a range of techniques such as CBT, EMDR, EFT, Gottman therapy and Attachment Theory — all through a lens that centers on what’s best for you. My aim is to partner with you as you work through the challenges, providing support as you move forward on your path to healing and growth.',
    'about.idealHeading': 'Who I work with',
    'about.idealBody':
      'The pain of past experiences can stay with us, shaping how we see ourselves and how we relate to the people we love. I offer a safe, compassionate space for individuals healing from trauma and for couples who feel stuck in painful cycles and long for closeness. I also support clients navigating anxiety, depression, life transitions, and other challenges that make life feel heavy.',
    'about.languagesHeading': 'Therapy in English and Mandarin',
    'about.languagesBody':
      'I also provide therapy in both English and Mandarin. My hope is that therapy can be a place where you feel safe enough to be honest, understood without judgment, and supported as you work through what has brought you here.',
    'about.translationNotice': '',

    // ── Services page ───────────────────────────────────────────────────────
    'servicesPage.eyebrow': 'Services',
    'servicesPage.heading': 'How we might work together',
    'servicesPage.lede':
      'Individual and couples therapy for adults, drawing on evidence-based methods and tailored to what you bring.',
    'servicesPage.careTypesHeading': 'Types of care',
    'servicesPage.specialtiesHeading': 'Areas of focus',
    'servicesPage.specialtiesLede':
      'The areas I work in most often. The first four are my primary specialties.',
    'servicesPage.topSpecialty': 'Top specialty',
    'servicesPage.agesHeading': 'Ages served',
    'servicesPage.agesBody': 'Adults',
    'servicesPage.formatHeading': 'Session format',
    'servicesPage.methodsHeading': 'Therapy methods',
    'servicesPage.methodsLede':
      'Evidence-based approaches I draw from, always tailored to your individual needs and experiences.',
    'servicesPage.faqHeading': 'Frequently asked questions',
    'servicesPage.ctaHeading': 'Ready when you are',
    'servicesPage.ctaBody': 'Find your insurance plan and book on the matching platform.',

    // ── Therapy methods ─────────────────────────────────────────────────────
    'method.cbt.name': 'Cognitive Behavioral Therapy (CBT)',
    'method.cbt.desc':
      'Noticing how thoughts, feelings and behaviour feed one another, and building practical ways to interrupt unhelpful cycles.',
    'method.emdr.name': 'EMDR',
    'method.emdr.desc':
      'Eye Movement Desensitization and Reprocessing — a structured approach to processing traumatic memories so they carry less charge.',
    'method.gottman.name': 'Gottman Method',
    'method.gottman.desc':
      'Research-based couples work on communication, conflict and rebuilding friendship and trust.',
    'method.attachment.name': 'Attachment-Based Therapy',
    'method.attachment.desc':
      'Understanding how early relationships shaped the way you connect now, and what it takes to feel secure.',
    'method.narrative.name': 'Narrative Therapy',
    'method.narrative.desc':
      'Separating you from the problem, and re-authoring the story you carry about yourself.',
    'method.eft.name': 'Emotionally Focused Therapy (EFT)',
    'method.eft.desc':
      'Working with the emotions underneath conflict to build a more secure bond.',

    // ── FAQ ─────────────────────────────────────────────────────────────────
    'faq.first.q': 'What happens in the first session?',
    'faq.first.a':
      'Our first session is simply a chance for us to sit down and get a sense of what you’ve been carrying. You might share a bit about what led you to reach out, or what’s been feeling hardest lately. As we talk, we’ll also notice whether working together feels supportive and like a good fit.',
    'faq.language.q': 'Do you offer sessions in Chinese?',
    'faq.language.a':
      'Yes. I provide therapy in both English and Mandarin, and you are welcome to move between them in session if that is how you think.',
    'faq.insurance.q': 'Do you accept my insurance?',
    'faq.insurance.a':
      'I accept Aetna, Anthem Blue Cross, Carelon Behavioral Health and Cigna through Headway; Kaiser Permanente Southern California and Optum through Rula; and Kaiser Permanente Northern California through Grow Therapy. Each plan books on its own platform — see the Contact page.',
    'faq.cost.q': 'What if I don’t have insurance, or you don’t take mine?',
    'faq.cost.a':
      'Private pay sessions are $160 for individuals and $200 for couples. A sliding scale is available for eligible clients — please inquire for details.',
    'faq.pace.q': 'How long does therapy take?',
    'faq.pace.a':
      'There is no set answer, and no pace you are expected to keep. We take things one step at a time, and decide together on a rhythm that works for you.',
    'faq.couples.q': 'Do you work with couples as well as individuals?',
    'faq.couples.a':
      'Yes. I work with adults one to one and with couples, including couples who feel stuck in painful cycles and want to find their way back to closeness.',

    // ── Contact page ────────────────────────────────────────────────────────
    'contactPage.eyebrow': 'Contact & scheduling',
    'contactPage.heading': 'Where to start',
    'contactPage.lede':
      'Find your insurance plan below and book directly on the platform that handles it. If you are paying privately or your plan is not listed, get in touch with me directly.',
    'contactPage.detailsHeading': 'Get in touch',
    'contactPage.emailLabel': 'Email',
    'contactPage.phoneLabel': 'Phone',
    'contactPage.locationLabel': 'Location',
    'contactPage.statesLabel': 'Licensed to practise in',
    'contactPage.formatLabel': 'Session format',
    'contactPage.consultHeading': 'Consultation availability',
    'contactPage.generalHeading': 'General enquiries',
    'contactPage.generalBody':
      'For questions about availability, insurance or fees, email or call and I will get back to you.',
    'contactPage.privacyHeading': 'Please keep it general',
    'contactPage.privacyBody':
      'This website does not collect medical or mental-health information, and email is not a secure channel. Please keep first contact general — intake and clinical details are handled on the secure booking platform once you schedule.',

    // ── Footer ──────────────────────────────────────────────────────────────
    'footer.navHeading': 'Pages',
    'footer.contactHeading': 'Contact',
    'footer.directoryHeading': 'Professional directories',
    'footer.crisisHeading': 'In a crisis',
    'footer.crisisBody':
      'This website is not for emergencies. If you or someone else is in immediate danger, call {emergency}. For mental-health crisis support, call or text the Suicide & Crisis Lifeline on {lifeline}, or {textline}.',
    'footer.privacy': 'Privacy policy',
    'footer.copyright': '© {year} Alice Zhang Therapy. All rights reserved.',
    'footer.disclaimer':
      'Information on this website is for general purposes only and is not a substitute for professional diagnosis or treatment.',

    // ── Temporary stub pages (privacy only, now) ────────────────────────────
    'stub.heading': 'This page is coming next',
    'stub.body':
      'The privacy policy is being prepared. In the meantime: this site collects no personal information and uses no tracking or analytics.',
    'stub.back': 'Back to Home',

    // ── Shared ──────────────────────────────────────────────────────────────
    'common.confirm': 'CONFIRM',
    'common.confirmTitle':
      'Alice should confirm this — it came from two sources that disagreed.',
    'common.todoTitle': 'Placeholder — needs real information before launch.',
    'common.externalLink': 'Opens in a new tab',
  },

  zh: {
    // ── Meta ────────────────────────────────────────────────────────────────
    'meta.home.title': 'Alice Zhang 心理咨询 | 加州尔湾心理咨询师',
    'meta.home.description':
      '为加州尔湾的成人与伴侣提供温暖、协作的心理咨询。焦虑、创伤、关系困扰与人生转变——提供中文与英文咨询。',
    'meta.about.title': '关于 Alice | Alice Zhang 心理咨询',
    'meta.about.description':
      '认识 Alice Zhang——一位在加州尔湾执业的心理咨询师，服务于个人与伴侣。了解她的背景、咨询取向，以及第一次会谈会是什么样子。',
    'meta.services.title': '服务项目 | Alice Zhang 心理咨询',
    'meta.services.description':
      '针对焦虑、创伤、PTSD、女性议题、抑郁与人生转变的个人与伴侣咨询。运用 CBT、EMDR、EFT、Gottman 取向与依恋取向。',
    'meta.contact.title': '联系与预约 | Alice Zhang 心理咨询',
    'meta.contact.description':
      '查找你的保险方案，通过 Headway、Rula 或 Grow Therapy 预约 Alice Zhang，或直接联系安排自费咨询。',

    // ── Navigation ──────────────────────────────────────────────────────────
    'nav.home': '首页',
    'nav.about': '关于我',
    'nav.services': '服务项目',
    'nav.contact': '联系与预约',
    'nav.blog': '文章',
    'nav.cta': '预约咨询',
    'nav.menu': '菜单',
    'nav.close': '关闭菜单',
    'nav.langLabel': '语言',
    'nav.skip': '跳至主要内容',

    // ── Hero ────────────────────────────────────────────────────────────────
    'hero.eyebrow': '心理咨询师 · 加州尔湾',
    'hero.heading': '一个被听见的空间。',
    'hero.intro':
      '我是 Alice Zhang，一位心理咨询师，陪伴个人与伴侣走过焦虑、创伤、关系困扰与人生转变。咨询可以用中文或英文进行。',
    'hero.voice': '开始咨询需要勇气。我希望在我们的工作里，你可以自在地做自己。',
    'hero.ctaPrimary': '开始咨询',
    'hero.ctaSecondary': '了解更多',
    'hero.portraitAlt': 'Alice Zhang 的照片',
    'hero.portraitPlaceholder': '专业形象照',
    'hero.portraitHint': '[TODO：请提供形象照]',

    // ── Services overview (Home) ────────────────────────────────────────────
    'services.eyebrow': '我能提供的帮助',
    'services.heading': '依照你所承载的，来安排咨询的方向',
    'services.lede': '我为成人提供一对一与伴侣咨询。每个人带着各自的经历前来，节奏也各不相同。',
    'services.cta': '查看全部服务',
    'services.focusLabel': '主要议题',

    // ── Care types ──────────────────────────────────────────────────────────
    'careType.individual.name': '个人咨询',
    'careType.individual.desc':
      '一对一地处理焦虑、创伤、自我怀疑，以及那些一再重复的模式——以适合你的节奏进行。',
    'careType.couples.name': '伴侣咨询',
    'careType.couples.desc':
      '为困在痛苦循环中、渴望重新靠近彼此的伴侣，提供一个稳定的空间，运用 Gottman 取向。',

    // ── Specialties ─────────────────────────────────────────────────────────
    'specialty.anxiety.name': '焦虑',
    'specialty.anxiety.desc': '为那些停不下来的担忧，以及让日常变得沉重的不知所措。',
    'specialty.womens.name': '女性议题',
    'specialty.womens.desc':
      '身份认同、外界期待、人际界限，以及女性在不同人生阶段所承担的特有压力。',
    'specialty.trauma.name': '创伤',
    'specialty.trauma.desc': '一个安全而充满同理的空间，陪你疗愈那些仍在影响你如何看待自己的经历。',
    'specialty.ptsd.name': '创伤后压力症 (PTSD)',
    'specialty.ptsd.desc': '有结构、具实证基础的支持，包括用于创伤后压力的 EMDR。',
    'specialty.depression.name': '抑郁',
    'specialty.depression.desc': '当失联与沉重让你难以再去触碰那些曾经有用的事物。',
    'specialty.stress.name': '压力管理',
    'specialty.stress.desc': '找到务实、可持续的方式承载你所承载的，而不至于把自己耗尽。',
    'specialty.cultural.name': '文化与族裔议题',
    'specialty.cultural.desc':
      '双文化与移民经验——语言、家庭期待，以及在不止一个地方安放自己的功课。',

    // ── Insurance & payment ─────────────────────────────────────────────────
    'insurance.eyebrow': '保险与付费',
    'insurance.heading': '找到你的保险，找到预约入口',
    'insurance.lede':
      '预约通过承接你保险的平台进行。请在下方找到你的保险方案，即可直接前往对应的预约页面。',
    'insurance.acceptedVia': '支持的保险',
    'insurance.bookOn': '前往预约：',
    'insurance.contactDirect': '直接联系 Alice',
    'insurance.privatePayHeading': '自费 / 其他保险',
    'insurance.rateIndividual': '个人咨询',
    'insurance.rateCouples': '伴侣咨询',
    'insurance.slidingScale': '浮动收费',
    'insurance.slidingScaleBody': '符合条件的来访者可申请，详情请来信咨询。',
    'insurance.unsureHeading': '不确定自己的保险方案？',
    'insurance.unsureBody':
      '这很常见，你不需要自己弄清楚。来信告诉我你的保险公司名称，我会告诉你应该从哪里预约。',
    'insurance.unsureCta': '咨询保险事宜',

    // ── Credentials ─────────────────────────────────────────────────────────
    'credentials.eyebrow': '专业资历',
    'credentials.heading': '资格与执照',
    'credentials.title': '专业头衔',
    'credentials.license': '执照编号',
    'credentials.licenseType': '执照类别',
    'credentials.licenseIn': '执业州别',
    'credentials.experience': '执业年资',
    'credentials.education': '学历与训练',
    'credentials.languages': '可用语言',
    'credentials.affiliations': '专业组织',
    'credentials.verify': '已认证的专业档案',
    'credentials.verifyNote': '执照资格可通过以下专业目录独立查证。',

    // ── Closing CTA ─────────────────────────────────────────────────────────
    'cta.heading': '你不需要事先准备好该说什么。',
    'cta.body':
      '许多人前来时都不知该如何开口，而那正是一个很好的起点。当你准备好了，我很期待收到你的消息。',
    'cta.primary': '预约咨询',
    'cta.secondary': '联系方式',

    // ── About page ──────────────────────────────────────────────────────────
    'about.eyebrow': '关于我',
    'about.heading': '很高兴认识你！',
    'about.intro': '你好！如果你来到这里，也许你正在想：咨询是否适合我？而我，是否会是合适的人？',
    'about.p1':
      '我陪伴那些被过往经历压着前行的个人与伴侣——他们常会发现某些模式一再重复，出现在亲密关系里，或出现在他们对待自己的方式中。许多人来到咨询室时感到不知所措或与人疏离，也困惑于为什么明明已经很努力，改变却依然如此艰难。',
    'about.quote': '我们一步一步来，温和地探看表面之下的东西，同时始终以你觉得最被支持的方式为准。',
    'about.p2':
      '在咨询中，我提供一个温暖而充满同理的空间——你不需要表现，不需要把一切都想明白，也不需要配合任何特定的进度。我相信，疗愈始于你感到足够安全、可以做自己，并且被支持到不必独自承担一切。',
    'about.approachHeading': '我的咨询取向',
    'about.approachBody':
      '我的工作方式是协作的，并依照你的情况量身调整，运用 CBT、EMDR、EFT、Gottman 取向与依恋取向等具实证基础的方法，支持真实而持久的改变。',
    'about.firstSessionHeading': '你可以从我这里期待什么',
    'about.firstSessionBody':
      '第一次会谈，单纯是我们坐下来，一起感受你一直以来承载着什么。你可以谈谈是什么让你决定联系我，或最近什么让你觉得最难。在谈话的过程里，我们也会一起留意：一起工作是否让你感到被支持，是否合适。',
    'about.strengthsHeading': '我的专长',
    'about.strengthsBody':
      '我以开放的心进入咨询，运用 CBT、EMDR、EFT、Gottman 取向与依恋理论等多种方法——而所有这些，都透过「什么对你最好」这个视角来使用。我希望能与你并肩，陪你穿过眼前的困难，在疗愈与成长的路上给你支持。',
    'about.idealHeading': '我服务的对象',
    'about.idealBody':
      '过往经历带来的痛，会留在我们身上，形塑我们如何看待自己，也形塑我们如何对待所爱的人。我为正在从创伤中疗愈的个人，以及困在痛苦循环、渴望重新靠近彼此的伴侣，提供一个安全而充满同理的空间。我也陪伴正在经历焦虑、抑郁、人生转变，以及其他让生活变得沉重的来访者。',
    'about.languagesHeading': '中文与英文咨询',
    'about.languagesBody':
      '我同时提供中文与英文的心理咨询。我希望咨询可以成为一个地方：在这里你感到足够安全而能够诚实，被理解而不被评判，并在梳理那些带你前来的事情时，始终有人支持。',
    'about.translationNotice':
      '本页中 Alice 的个人叙述为中文翻译初稿，等待她本人审阅后定稿。',

    // ── Services page ───────────────────────────────────────────────────────
    'servicesPage.eyebrow': '服务项目',
    'servicesPage.heading': '我们可以如何一起工作',
    'servicesPage.lede':
      '为成人提供个人与伴侣咨询，运用具实证基础的方法，并依照你带来的议题调整。',
    'servicesPage.careTypesHeading': '咨询形式',
    'servicesPage.specialtiesHeading': '主要议题',
    'servicesPage.specialtiesLede': '我最常陪伴的议题领域，前四项是我的主要专长。',
    'servicesPage.topSpecialty': '主要专长',
    'servicesPage.agesHeading': '服务年龄',
    'servicesPage.agesBody': '成人',
    'servicesPage.formatHeading': '咨询形式',
    'servicesPage.methodsHeading': '咨询方法',
    'servicesPage.methodsLede':
      '我所运用的具实证基础的取向，并始终依照你个人的需要与经验来调整。',
    'servicesPage.faqHeading': '常见问题',
    'servicesPage.ctaHeading': '当你准备好了',
    'servicesPage.ctaBody': '找到你的保险方案，在对应的平台上预约。',

    // ── Therapy methods ─────────────────────────────────────────────────────
    'method.cbt.name': '认知行为治疗 (CBT)',
    'method.cbt.desc':
      '看见想法、情绪与行为如何彼此牵动，并建立具体可行的方式，来中断那些无益的循环。',
    'method.emdr.name': 'EMDR（眼动减敏与历程更新）',
    'method.emdr.desc':
      '一种有结构的取向，用以处理创伤记忆，让这些记忆不再带着那么强的冲击。',
    'method.gottman.name': 'Gottman 取向',
    'method.gottman.desc': '以研究为基础的伴侣工作，处理沟通、冲突，并重建友谊与信任。',
    'method.attachment.name': '依恋取向治疗',
    'method.attachment.desc':
      '理解早年关系如何形塑你此刻与人连结的方式，以及什么能让你感到安全。',
    'method.narrative.name': '叙事治疗',
    'method.narrative.desc': '把你与问题分开，并重新书写你一直背负着的、关于自己的故事。',
    'method.eft.name': '情绪取向治疗 (EFT)',
    'method.eft.desc': '处理冲突底下的情绪，以建立更安全的情感连结。',

    // ── FAQ ─────────────────────────────────────────────────────────────────
    'faq.first.q': '第一次会谈会发生什么？',
    'faq.first.a':
      '第一次会谈，单纯是我们坐下来，一起感受你一直以来承载着什么。你可以谈谈是什么让你决定联系我，或最近什么让你觉得最难。在谈话的过程里，我们也会一起留意：一起工作是否让你感到被支持，是否合适。',
    'faq.language.q': '可以用中文进行咨询吗？',
    'faq.language.a':
      '可以。我同时提供中文与英文咨询。如果你习惯在两种语言之间切换，在会谈中这样做也完全没问题。',
    'faq.insurance.q': '你接受我的保险吗？',
    'faq.insurance.a':
      '我通过 Headway 接受 Aetna、Anthem Blue Cross、Carelon Behavioral Health 与 Cigna；通过 Rula 接受 Kaiser Permanente 南加州与 Optum；通过 Grow Therapy 接受 Kaiser Permanente 北加州。每种保险在各自的平台上预约，详见「联系与预约」页面。',
    'faq.cost.q': '如果我没有保险，或你不接受我的保险呢？',
    'faq.cost.a':
      '自费咨询费用为个人每次 $160、伴侣每次 $200。符合条件的来访者可申请浮动收费，详情请来信咨询。',
    'faq.pace.q': '咨询需要进行多久？',
    'faq.pace.a':
      '这没有固定答案，也没有你必须跟上的进度。我们一步一步来，一起找到适合你的节奏。',
    'faq.couples.q': '你同时接个人与伴侣吗？',
    'faq.couples.a':
      '是的。我为成人提供一对一咨询，也接伴侣——包括那些困在痛苦循环中、希望重新找回亲近感的伴侣。',

    // ── Contact page ────────────────────────────────────────────────────────
    'contactPage.eyebrow': '联系与预约',
    'contactPage.heading': '从这里开始',
    'contactPage.lede':
      '请在下方找到你的保险方案，直接在承接该保险的平台上预约。如果你选择自费，或你的保险不在列表中，欢迎直接与我联系。',
    'contactPage.detailsHeading': '联系方式',
    'contactPage.emailLabel': '电子邮件',
    'contactPage.phoneLabel': '电话',
    'contactPage.locationLabel': '地点',
    'contactPage.statesLabel': '执业州别',
    'contactPage.formatLabel': '咨询形式',
    'contactPage.consultHeading': '可预约时间',
    'contactPage.generalHeading': '一般咨询',
    'contactPage.generalBody':
      '若想了解可预约时间、保险或费用等问题，欢迎来信或来电，我会尽快回复你。',
    'contactPage.privacyHeading': '请先保持一般性的询问',
    'contactPage.privacyBody':
      '本网站不收集任何医疗或心理健康信息，电子邮件也并非安全的传输管道。初次联系时请保持一般性的内容——初谈资料与临床细节会在你完成预约后，于安全的预约平台上处理。',

    // ── Footer ──────────────────────────────────────────────────────────────
    'footer.navHeading': '页面',
    'footer.contactHeading': '联系方式',
    'footer.directoryHeading': '专业目录',
    'footer.crisisHeading': '紧急情况',
    'footer.crisisBody':
      '本网站不适用于紧急情况。如果你或他人正处于立即的危险中，请拨打 {emergency}。如需心理危机支援，请拨打或发短信至自杀与危机生命线 {lifeline}，或{textline}。',
    'footer.privacy': '隐私政策',
    'footer.copyright': '© {year} Alice Zhang 心理咨询。保留所有权利。',
    'footer.disclaimer': '本网站信息仅供一般参考，不能替代专业的诊断或治疗。',

    // ── Temporary stub pages (privacy only, now) ────────────────────────────
    'stub.heading': '此页面即将完成',
    'stub.body':
      '隐私政策正在准备中。在此之前：本网站不收集任何个人信息，也未使用任何追踪或分析工具。',
    'stub.back': '返回首页',

    // ── Shared ──────────────────────────────────────────────────────────────
    'common.confirm': '待确认',
    'common.confirmTitle': '此项来自两个不一致的来源，请 Alice 确认。',
    'common.todoTitle': '占位内容——上线前需填入真实信息。',
    'common.externalLink': '在新分页中开启',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

/**
 * Compile-time guarantee that `zh` covers every key in `en`.
 * Adding an English string without its Chinese counterpart fails type-checking.
 */
const translationParity: Record<UIKey, string> = ui.zh;
void translationParity;
