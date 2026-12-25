// Trust and buyer content: NDA, working hours, pricing, FAQ and the extra inquiry labels.
// Every statement here is either an owner-approved commitment or a fact from Business_Capabilities.pdf.
// Not approved, so never add: currency or payment route, legal entity details, GOST/ESKD compliance,
// "main markets" wording, client testimonials, guaranteed turnaround times for estimates.

import type { Locale } from "@/i18n/config";

export type FaqItem = { q: string; a: string };

export type Trust = {
  cta: {
    proposal: string;
    sendSpec: string;
  };
  workingHours: {
    eyebrow: string;
    title: string;
    rows: { label: string; value: string }[];
    note: string;
  };
  nda: {
    eyebrow: string;
    title: string;
    points: string[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    lead: string;
    factorsTitle: string;
    factors: string[];
    stepsTitle: string;
    steps: string[];
    termsTitle: string;
    terms: { title: string; body: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    lead: string;
    items: FaqItem[];
  };
  contact: {
    hoursLabel: string;
    hoursValue: string;
    replyLabel: string;
    replyValue: string;
    nda: string;
    faqLink: string;
  };
  inquiry: {
    typeProposal: string;
    deadline: string;
    deadlineHint: string;
    cad: string;
    cadYes: string;
    cadNo: string;
    cadNa: string;
    format: string;
    formatPick: string;
    formatReport: string;
    formatDrawings: string;
    formatCode: string;
    formatPresentation: string;
    formatOther: string;
    filesNote: string;
    consentBefore: string;
    consentLink: string;
    consentAfter: string;
    consentLine: string;
    sideTitle: string;
    replyNote: string;
    ndaNote: string;
    submitEmail: string;
    notConfigured: string;
    fallbackPhone: string;
    fallbackContact: string;
    copyMessage: string;
    copied: string;
  };
};

const ndaEn =
  "We sign a non-disclosure agreement before you share access, data or other business information. Your files are used only for your project and are not shared with third parties. Projects are not shown on our site without your written permission.";
const ndaRu =
  "Мы подписываем соглашение о неразглашении до того, как вы передадите доступы, данные или другую деловую информацию. Ваши файлы используются только для вашего проекта и не передаются третьим лицам. Проекты не публикуются на нашем сайте без вашего письменного разрешения.";

const en: Trust = {
  cta: {
    proposal: "Request a proposal",
    sendSpec: "Send your brief",
  },
  workingHours: {
    eyebrow: "Working hours",
    title: "When you can reach us",
    rows: [
      { label: "Tashkent, Dushanbe, Islamabad", value: "Weekdays, 12:00 to 20:00" },
      { label: "Bishkek", value: "Weekdays, 13:00 to 21:00" },
      { label: "Moscow", value: "Weekdays, 10:00 to 18:00" },
      { label: "Other cities", value: "We agree a time for calls at the start" },
      { label: "Replies", value: "Within one working day" },
    ],
    note: "Decisions and changes are confirmed in writing after each call.",
  },
  nda: {
    eyebrow: "Confidentiality",
    title: "NDA before any files",
    points: [
      "We sign a non-disclosure agreement before you share access, data or other business information.",
      "Your files are used only for your project and are not shared with third parties.",
      "Projects are not shown on our site without your written permission.",
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "How a project is priced",
    lead: "Each project is priced individually once the task is clear.",
    factorsTitle: "What the price depends on",
    factors: ["Scope and complexity of the work", "Material you already have", "Deliverables and their format", "The deadline"],
    stepsTitle: "From first call to agreed proposal",
    steps: [
      "After a short call we send a written proposal with the scope, stages, timing and fees.",
      "A preliminary estimate is not an offer. Work starts once the proposal is agreed.",
      "Any change of scope is agreed in writing before it is done.",
    ],
    termsTitle: "Terms that apply to every project",
    terms: [
      { title: "Paid pilot", body: "You can start with a short paid trial stage before committing to the full project." },
      { title: "No brief yet", body: "If there is no ready brief, we can prepare it with you as the first stage." },
      { title: "Ownership of results", body: "After full payment, the results belong to you: designs, text, source code and reports, as set out in the contract." },
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "Frequently asked questions",
    lead: "Short answers on confidentiality, pricing, ways to hire us and how we work with you.",
    items: [
      {
        q: "Do you work with companies in Central Asia?",
        a: "Yes, the site and the services are meant for them first of all. We work in Russian, Islamabad keeps the same time as Tashkent and Dushanbe, and the team includes a graduate of a university in Bishkek.",
      },
      {
        q: "How do you price a project?",
        a: "Each project is priced individually once the task is clear. The price depends on the amount of work, the material you already have, the deliverables and the deadline. After a short call we send a written proposal. A preliminary estimate is not an offer, and work starts once the proposal is agreed.",
      },
      {
        q: "Can we start with something small?",
        a: "Yes. You can start with a short paid trial stage, for example one ad campaign or one automated workflow, and then decide whether to continue.",
      },
      {
        q: "Can you run things for us every month?",
        a: "Yes. Social media, ads, email and support can run from month to month, billed by the hour or for an agreed amount of work. A project with a clear scope is usually done at a fixed price in stages.",
      },
      {
        q: "We do not have a brief yet. Can you help?",
        a: "Yes. If there is no ready brief, we can prepare it with you as the first stage.",
      },
      {
        q: "Do you sign a non-disclosure agreement?",
        a: ndaEn,
      },
      {
        q: "How do we share files and access?",
        a: "Mention in your inquiry what material and access you have. We sign the non-disclosure agreement first, then agree with you how to share them.",
      },
      {
        q: "Who owns the results?",
        a: "After full payment, the results belong to you, including designs, text, source code and reports, as set out in the contract.",
      },
      {
        q: "When can we reach you, and how fast do you reply?",
        a: "On weekdays from 12:00 to 20:00 Tashkent time, which is 10:00 to 18:00 in Moscow. We reply within one working day and confirm decisions in writing after each call.",
      },
      {
        q: "Can we hire you through Upwork or Fiverr?",
        a: "Yes. You can hire us directly or through platforms such as Upwork and Fiverr. When you hire us through a platform, the contract and payment follow that platform's terms.",
      },
    ],
  },
  contact: {
    hoursLabel: "Working hours",
    hoursValue: "Weekdays, 12:00 to 20:00 Tashkent time",
    replyLabel: "Reply time",
    replyValue: "Within one working day",
    nda: "We sign an NDA before you share access, data or other business information.",
    faqLink: "Frequently asked questions",
  },
  inquiry: {
    typeProposal: "Request a proposal",
    deadline: "Deadline",
    deadlineHint: "For example, end of March",
    cad: "Do you have a brief?",
    cadYes: "Yes",
    cadNo: "No",
    cadNa: "Partly",
    format: "What should the result be?",
    formatPick: "Choose",
    formatReport: "Report",
    formatDrawings: "Marketing materials",
    formatCode: "Website, automation or system",
    formatPresentation: "Presentation",
    formatOther: "Other",
    filesNote: "Have a brief, designs or data? Mention it here. After the NDA we will agree how to share files.",
    consentBefore: "I agree to the processing of my personal data as described in the ",
    consentLink: "privacy policy",
    consentAfter: ".",
    consentLine: "Consent to personal data processing: given",
    sideTitle: "Before you send",
    replyNote: "We reply within one working day, on weekdays from 12:00 to 20:00 Tashkent time.",
    ndaNote: "We sign a non-disclosure agreement before you share access, data or other business information.",
    submitEmail: "Send by email",
    notConfigured: "This channel is not connected yet. You can copy your message and send it another way, call us, or use the contact page.",
    fallbackPhone: "Telephone",
    fallbackContact: "Contact page",
    copyMessage: "Copy message",
    copied: "Message copied",
  },
};

const ru: Trust = {
  cta: {
    proposal: "Получить коммерческое предложение",
    sendSpec: "Отправить ТЗ или описание задачи",
  },
  workingHours: {
    eyebrow: "Часы работы",
    title: "Когда мы на связи",
    rows: [
      { label: "Ташкент, Душанбе, Исламабад", value: "По будням с 12:00 до 20:00" },
      { label: "Бишкек", value: "По будням с 13:00 до 21:00" },
      { label: "Москва", value: "По будням с 10:00 до 18:00" },
      { label: "Другие города", value: "Время созвонов согласуем в начале работы" },
      { label: "Ответ", value: "В течение одного рабочего дня" },
    ],
    note: "После каждого созвона решения и изменения подтверждаются письменно.",
  },
  nda: {
    eyebrow: "Конфиденциальность",
    title: "NDA до передачи файлов",
    points: [
      "Мы подписываем соглашение о неразглашении до того, как вы передадите доступы, данные или другую деловую информацию.",
      "Ваши файлы используются только для вашего проекта и не передаются третьим лицам.",
      "Проекты не публикуются на нашем сайте без вашего письменного разрешения.",
    ],
  },
  pricing: {
    eyebrow: "Стоимость",
    title: "Как определяется стоимость",
    lead: "Стоимость каждого проекта рассчитывается индивидуально, когда задача ясна.",
    factorsTitle: "От чего зависит стоимость",
    factors: ["Объём и сложность работ", "Материалы, которые у вас уже есть", "Состав результатов и их формат", "Срок выполнения"],
    stepsTitle: "От первого звонка до согласованного предложения",
    steps: [
      "После короткого созвона мы направляем письменное коммерческое предложение: объём работ, этапы, сроки и стоимость.",
      "Предварительная оценка не является офертой. Работа начинается после согласования коммерческого предложения.",
      "Любое изменение объёма работ сначала согласуется письменно.",
    ],
    termsTitle: "Условия для каждого проекта",
    terms: [
      { title: "Платный пробный этап", body: "Можно начать с короткого платного пробного этапа, прежде чем заказывать весь проект." },
      { title: "Нет готового ТЗ", body: "Если технического задания или брифа нет, мы можем подготовить его вместе с вами на первом этапе." },
      { title: "Права на результаты", body: "После полной оплаты результаты принадлежат вам: макеты, тексты, исходный код и отчёты, как указано в договоре." },
    ],
  },
  faq: {
    eyebrow: "Вопросы",
    title: "Частые вопросы",
    lead: "Коротко о конфиденциальности, стоимости, форматах сотрудничества и порядке работы.",
    items: [
      {
        q: "Вы работаете с компаниями из Центральной Азии?",
        a: "Да, сайт и услуги рассчитаны прежде всего на них. Мы работаем на русском языке, Исламабад живёт по тому же времени, что Ташкент и Душанбе, а в команде есть выпускник бишкекского вуза.",
      },
      {
        q: "Как рассчитывается стоимость?",
        a: "Стоимость каждого проекта рассчитывается индивидуально, когда задача ясна. Она зависит от объёма работ, материалов, которые у вас уже есть, состава результатов и срока. После короткого созвона мы присылаем письменное предложение. Предварительная оценка не является офертой, работа начинается после согласования предложения.",
      },
      {
        q: "Можно ли начать с небольшой задачи?",
        a: "Да. Можно начать с короткого платного пробного этапа, например с одной рекламной кампании или одного сценария автоматизации, а потом решить, продолжать ли.",
      },
      {
        q: "Можно ли заказать постоянное ведение?",
        a: "Да. Соцсети, рекламу, рассылки и поддержку можно вести из месяца в месяц, с почасовой оплатой или согласованным объёмом. Понятный по объёму проект обычно делаем по фиксированной цене с этапами.",
      },
      {
        q: "У нас нет брифа или ТЗ. Вы поможете?",
        a: "Да. Если готового задания нет, мы можем подготовить его вместе с вами на первом этапе.",
      },
      {
        q: "Вы подписываете соглашение о неразглашении?",
        a: ndaRu,
      },
      {
        q: "Как передать вам доступы и файлы?",
        a: "Укажите в заявке, какие материалы и доступы у вас есть. Сначала мы подписываем соглашение о неразглашении, затем согласуем с вами, как их передать.",
      },
      {
        q: "Кому принадлежат результаты?",
        a: "После полной оплаты результаты принадлежат вам, в том числе макеты, тексты, исходный код и отчёты, как указано в договоре.",
      },
      {
        q: "Когда вы на связи и как быстро отвечаете?",
        a: "По будням с 12:00 до 20:00 по времени Ташкента, это с 10:00 до 18:00 по Москве. Мы отвечаем в течение одного рабочего дня, а после каждого созвона подтверждаем решения письменно.",
      },
      {
        q: "Можно ли заказать работу через Upwork или Fiverr?",
        a: "Да. Нанять нас можно напрямую или через платформы, такие как Upwork и Fiverr. Если вы нанимаете нас через платформу, договор и оплата регулируются её условиями.",
      },
    ],
  },
  contact: {
    hoursLabel: "Часы работы",
    hoursValue: "По будням с 12:00 до 20:00 по времени Ташкента",
    replyLabel: "Срок ответа",
    replyValue: "В течение одного рабочего дня",
    nda: "Мы подписываем NDA до того, как вы передадите доступы, данные или другую деловую информацию.",
    faqLink: "Частые вопросы",
  },
  inquiry: {
    typeProposal: "Запрос коммерческого предложения",
    deadline: "Срок",
    deadlineHint: "Например, конец марта",
    cad: "Есть ли у вас бриф или ТЗ?",
    cadYes: "Да",
    cadNo: "Нет",
    cadNa: "Частично",
    format: "Что должно получиться",
    formatPick: "Выберите",
    formatReport: "Отчёт",
    formatDrawings: "Маркетинговые материалы",
    formatCode: "Сайт, автоматизация или система",
    formatPresentation: "Презентация",
    formatOther: "Другое",
    filesNote: "Есть бриф, макеты или данные? Укажите это здесь. После подписания NDA мы согласуем, как передать файлы.",
    consentBefore: "Я даю согласие на обработку моих персональных данных в соответствии с ",
    consentLink: "политикой конфиденциальности",
    consentAfter: ".",
    consentLine: "Согласие на обработку персональных данных: дано",
    sideTitle: "Перед отправкой",
    replyNote: "Мы отвечаем в течение одного рабочего дня, по будням с 12:00 до 20:00 по времени Ташкента.",
    ndaNote: "Мы подписываем соглашение о неразглашении до того, как вы передадите доступы, данные или другую деловую информацию.",
    submitEmail: "Отправить по почте",
    notConfigured: "Этот канал пока не подключён. Вы можете скопировать сообщение и отправить его другим способом, позвонить нам или перейти на страницу контактов.",
    fallbackPhone: "Телефон",
    fallbackContact: "Страница контактов",
    copyMessage: "Скопировать сообщение",
    copied: "Сообщение скопировано",
  },
};

const bundles: Record<Locale, Trust> = { ru, en };
export const getTrust = (lang: Locale): Trust => bundles[lang];
