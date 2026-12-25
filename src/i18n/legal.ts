// Russian and English strings for the privacy policy and the company information (imprint) page.
// Writing rules: plain wording, no em or en dashes, arrows, middle dots or ellipsis characters.

import type { Locale } from "./config";

export type LegalSection = {
  id: string;
  title: string;
  body: string[];
  list?: string[];
  /** Paragraphs shown after the list. */
  after?: string[];
};

export type LegalDict = {
  footer: { privacy: string; legal: string };
  privacy: {
    nav: string;
    eyebrow: string;
    title: string;
    lead: string;
    updated: string;
    sections: LegalSection[];
    vercelPolicy: string;
    contactCta: string;
  };
  legal: {
    nav: string;
    eyebrow: string;
    title: string;
    lead: string;
    factsTitle: string;
    labels: {
      name: string;
      type: string;
      location: string;
      languages: string;
      website: string;
      registration: string;
      address: string;
      contact: string;
    };
    type: string;
    contactLink: string;
    sections: LegalSection[];
    privacyLink: string;
  };
};

const en: LegalDict = {
  footer: { privacy: "Privacy policy", legal: "Company information" },
  privacy: {
    nav: "Privacy policy",
    eyebrow: "Legal",
    title: "Privacy policy",
    lead: "How this website handles information about its visitors. In short: the site does not collect your personal data on a server, and it does not track you.",
    updated: "Last updated: 25 December 2026",
    sections: [
      {
        id: "who",
        title: "Who we are",
        body: [
          "This website is operated by Famifex, a marketing, automation and AI agency whose partners are based in Islamabad, Pakistan. This policy explains what information the website handles, why, and what choices you have.",
        ],
      },
      {
        id: "static",
        title: "A static website",
        body: [
          "This is a static website. It has no user accounts, no login and no database of visitors. We do not collect personal information through the website itself.",
        ],
      },
      {
        id: "inquiry",
        title: "The inquiry form and contact buttons",
        body: [
          "The inquiry form does not send or store anything on our servers. The details you type stay in your browser until you choose how to send them:",
        ],
        list: [
          "Email opens your own email program with the message already filled in.",
          "WhatsApp opens WhatsApp with the message already filled in.",
          "Telegram opens a chat with us in Telegram and copies the message to your device's clipboard so that you can paste it.",
        ],
        after: [
          "Some contact buttons on the site open a new message in Gmail in your browser instead of your email program. In every case nothing reaches us until you press send in that application yourself, and the website keeps no copy of what you wrote.",
        ],
      },
      // TODO(owner): confirm retention ("as long as we need it") and the no-selling, no-sharing commitment.
      {
        id: "messages",
        title: "Messages you send us",
        body: [
          "When you write to us by email, WhatsApp or Telegram, we receive your message and the contact details that come with it, such as your name, email address or phone number. We use this information only to reply to you and to discuss the work you asked about. We keep it for as long as we need it for that purpose and for our ordinary business records. We do not sell it and we do not share it with third parties for their own marketing.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies",
        body: [
          "The website sets one cookie, named \"lang\", when you choose a language with the language switcher. It stores the language you chose so that the site opens in that language next time. It expires after one year. The website sets no other cookies, and no advertising or tracking cookies.",
        ],
      },
      {
        id: "hosting",
        title: "Hosting and server logs",
        body: [
          "The website is hosted by Vercel. Like any web host, Vercel processes technical information needed to deliver and protect the site, such as IP addresses, browser type, the pages requested and the time of each request, and may keep it in server logs. This processing is governed by Vercel's own privacy policy.",
        ],
      },
      // TODO(owner): if Vercel Analytics or any tracker is ever enabled, rewrite this section and the cookies section first.
      {
        id: "analytics",
        title: "Analytics and tracking",
        body: [
          "The website does not use analytics, advertising or tracking tools at present. If that changes, we will update this policy before such tools are used.",
        ],
      },
      {
        id: "third-parties",
        title: "Third-party services",
        body: [
          "If you choose to contact us through Gmail, WhatsApp or Telegram, or follow a link to another website such as a project page on GitHub, Hugging Face or Zenodo, that service handles your information under its own privacy policy. We do not control how those services process data.",
        ],
      },
      // TODO(owner): confirm you can honour access, correction and deletion requests; 152-FZ and GDPR wording intentionally avoids claims of registration with Roskomnadzor or an EU representative.
      {
        id: "rights",
        title: "Your rights",
        body: [
          "You can ask us what personal information we hold about you from your messages, and ask us to correct or delete it. We will respond within a reasonable time.",
          "For visitors in Russia, we respect the rights of personal data subjects under Federal Law No. 152-FZ \"On Personal Data\" to the extent that it applies to us. For visitors in the European Union and the European Economic Area, we respect the rights given by the General Data Protection Regulation (GDPR) to the extent that it applies to us, including the rights of access, correction, deletion, restriction and objection, and the right to complain to your data protection authority.",
        ],
      },
      // TODO(owner): confirm that only the partners read incoming messages.
      {
        id: "transfers",
        title: "Where information is handled",
        body: [
          "Messages you send us are read and handled by the partners in Pakistan. The website itself is served by Vercel, which may deliver it from servers in several countries.",
        ],
      },
      {
        id: "contact",
        title: "Contact for privacy requests",
        body: [
          "To make a privacy request or ask a question about this policy, contact us through any of the channels listed on the contact page.",
        ],
      },
      {
        id: "changes",
        title: "Changes to this policy",
        body: ["We will post any changes on this page and update the date at the top."],
      },
    ],
    vercelPolicy: "Vercel privacy policy",
    contactCta: "Go to the contact page",
  },
  legal: {
    nav: "Company information",
    eyebrow: "Legal",
    title: "Company information",
    lead: "Details of the business that operates this website.",
    factsTitle: "Operator of this website",
    labels: {
      name: "Business name",
      type: "Type of business",
      location: "Partners based in",
      languages: "Working languages",
      website: "Website",
      registration: "Registration number",
      address: "Address",
      contact: "Contact",
    },
    type: "Marketing, automation and AI agency",
    contactLink: "Contact channels",
    sections: [
      {
        id: "content",
        title: "About the content of this site",
        body: [
          "The information on this website describes the services, skills and past work of the partners and the team. It is provided for general information and is not a binding offer. The scope, price and terms of any work are agreed separately with each client.",
        ],
      },
      {
        id: "links",
        title: "External links",
        body: [
          "This website links to other websites, such as project repositories and portfolios. We are not responsible for the content or privacy practices of those websites.",
        ],
      },
      {
        id: "copyright",
        title: "Copyright",
        body: [
          "The text and design of this website belong to Famifex unless stated otherwise. The illustrations were drawn for this website. The tea shop shown in them is made up.",
        ],
      },
    ],
    privacyLink: "Read the privacy policy",
  },
};

const ru: LegalDict = {
  footer: { privacy: "Политика конфиденциальности", legal: "Сведения о компании" },
  privacy: {
    nav: "Политика конфиденциальности",
    eyebrow: "Правовая информация",
    title: "Политика конфиденциальности",
    lead: "Как этот сайт обращается с информацией о посетителях. Коротко: сайт не собирает ваши персональные данные на сервере и не отслеживает вас.",
    updated: "Последнее обновление: 25 декабря 2026 г.",
    sections: [
      {
        id: "who",
        title: "Кто мы",
        body: [
          "Этот сайт принадлежит Famifex, агентству маркетинга, автоматизации и ИИ, партнёры которого находятся в Исламабаде (Пакистан). Настоящая политика объясняет, какую информацию обрабатывает сайт, с какой целью и какие у вас есть возможности выбора.",
        ],
      },
      {
        id: "static",
        title: "Статический сайт",
        body: [
          "Это статический сайт. На нём нет учётных записей, входа в личный кабинет и базы данных посетителей. Сам сайт не собирает персональные данные.",
        ],
      },
      {
        id: "inquiry",
        title: "Форма запроса и кнопки связи",
        body: [
          "Форма запроса ничего не отправляет и не сохраняет на наших серверах. Введённые вами данные остаются в браузере, пока вы не выберете способ отправки:",
        ],
        list: [
          "Электронная почта: открывается ваша почтовая программа с уже заполненным письмом.",
          "WhatsApp: открывается WhatsApp с уже заполненным сообщением.",
          "Telegram: открывается чат с нами в Telegram, а текст сообщения копируется в буфер обмена вашего устройства, чтобы вы могли его вставить.",
        ],
        after: [
          "Некоторые кнопки связи на сайте открывают новое письмо в Gmail в браузере, а не в почтовой программе. В любом случае мы ничего не получаем, пока вы сами не нажмёте «Отправить» в этом приложении, и сайт не хранит копию написанного вами текста.",
        ],
      },
      // TODO(owner): confirm retention ("as long as we need it") and the no-selling, no-sharing commitment.
      {
        id: "messages",
        title: "Сообщения, которые вы нам отправляете",
        body: [
          "Когда вы пишете нам по электронной почте, в WhatsApp или Telegram, мы получаем ваше сообщение и сопутствующие контактные данные, например имя, адрес электронной почты или номер телефона. Мы используем эту информацию только для ответа вам и обсуждения работы, о которой вы спросили. Мы храним её столько, сколько нужно для этой цели и для обычного делопроизводства. Мы не продаём её и не передаём третьим лицам для их собственного маркетинга.",
        ],
      },
      {
        id: "cookies",
        title: "Файлы cookie",
        body: [
          "Сайт устанавливает один файл cookie с именем «lang», когда вы выбираете язык с помощью переключателя языков. В нём хранится выбранный вами язык, чтобы при следующем посещении сайт открылся на нём. Срок его действия составляет один год. Других файлов cookie, в том числе рекламных и отслеживающих, сайт не устанавливает.",
        ],
      },
      {
        id: "hosting",
        title: "Хостинг и журналы сервера",
        body: [
          "Сайт размещён на платформе Vercel. Как и любой хостинг-провайдер, Vercel обрабатывает технические данные, необходимые для работы и защиты сайта, например IP-адреса, тип браузера, запрошенные страницы и время запросов, и может хранить их в журналах сервера. Такая обработка регулируется собственной политикой конфиденциальности Vercel.",
        ],
      },
      // TODO(owner): if Vercel Analytics or any tracker is ever enabled, rewrite this section and the cookies section first.
      {
        id: "analytics",
        title: "Аналитика и отслеживание",
        body: [
          "В настоящее время сайт не использует инструменты аналитики, рекламы или отслеживания. Если это изменится, мы обновим настоящую политику до начала их использования.",
        ],
      },
      {
        id: "third-parties",
        title: "Сторонние сервисы",
        body: [
          "Если вы решите связаться с нами через Gmail, WhatsApp или Telegram либо перейдёте по ссылке на другой сайт, например на страницу проекта в GitHub, Hugging Face или Zenodo, ваши данные обрабатывает этот сервис в соответствии со своей политикой конфиденциальности. Мы не контролируем обработку данных этими сервисами.",
        ],
      },
      // TODO(owner): confirm you can honour access, correction and deletion requests; 152-FZ and GDPR wording intentionally avoids claims of registration with Roskomnadzor or an EU representative.
      {
        id: "rights",
        title: "Ваши права",
        body: [
          "Вы можете узнать, какие персональные данные из ваших сообщений есть у нас, и попросить исправить или удалить их. Мы ответим в разумный срок.",
          "В отношении посетителей из России мы соблюдаем права субъектов персональных данных, предусмотренные Федеральным законом № 152-ФЗ «О персональных данных», в той мере, в какой он к нам применим. В отношении посетителей из Европейского союза и Европейской экономической зоны мы соблюдаем права, предусмотренные Общим регламентом по защите данных (GDPR), в той мере, в какой он к нам применим, включая право на доступ, исправление, удаление, ограничение обработки и возражение, а также право подать жалобу в надзорный орган по защите данных.",
        ],
      },
      // TODO(owner): confirm that only the partners read incoming messages.
      {
        id: "transfers",
        title: "Где обрабатывается информация",
        body: [
          "Сообщения, которые вы нам отправляете, читают и обрабатывают партнёры в Пакистане. Сам сайт предоставляет Vercel, который может отдавать его с серверов в разных странах.",
        ],
      },
      {
        id: "contact",
        title: "Обращения по вопросам конфиденциальности",
        body: [
          "Чтобы направить запрос о персональных данных или задать вопрос о настоящей политике, свяжитесь с нами по любому из каналов, указанных на странице контактов.",
        ],
      },
      {
        id: "changes",
        title: "Изменения политики",
        body: ["Все изменения мы публикуем на этой странице и обновляем дату в её начале."],
      },
    ],
    vercelPolicy: "Политика конфиденциальности Vercel",
    contactCta: "Перейти на страницу контактов",
  },
  legal: {
    nav: "Сведения о компании",
    eyebrow: "Правовая информация",
    title: "Сведения о компании",
    lead: "Информация о владельце этого сайта.",
    factsTitle: "Владелец сайта",
    labels: {
      name: "Название",
      type: "Вид деятельности",
      location: "Местонахождение партнёров",
      languages: "Рабочие языки",
      website: "Сайт",
      registration: "Регистрационный номер",
      address: "Адрес",
      contact: "Связь",
    },
    type: "Агентство маркетинга, автоматизации и ИИ",
    contactLink: "Каналы связи",
    sections: [
      {
        id: "content",
        title: "О содержании сайта",
        body: [
          "Информация на этом сайте описывает услуги, навыки и выполненные работы партнёров и команды. Она носит общий информационный характер и не является публичной офертой. Объём, стоимость и условия работы согласуются с каждым клиентом отдельно.",
        ],
      },
      {
        id: "links",
        title: "Внешние ссылки",
        body: [
          "Сайт содержит ссылки на другие сайты, например на репозитории проектов и портфолио. Мы не отвечаем за содержание и политику конфиденциальности этих сайтов.",
        ],
      },
      {
        id: "copyright",
        title: "Авторские права",
        body: [
          "Тексты и дизайн этого сайта принадлежат Famifex, если не указано иное. Иллюстрации нарисованы для этого сайта, чайная лавка на них вымышленная.",
        ],
      },
    ],
    privacyLink: "Политика конфиденциальности",
  },
};

const dicts: Record<Locale, LegalDict> = { ru, en };
export const getLegalDict = (lang: Locale): LegalDict => dicts[lang];
