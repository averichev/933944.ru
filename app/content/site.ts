// Public origin documented in README.md; shared by Astro and structured data.
export const site = {
  name: "ИСВО",
  url: "https://933944.ru/",
  description: "Разрабатываем и производим технику для овощеводства. Работаем с хозяйствами с\u00a02007\u00a0года.",
};

// The owner confirmed the business and correspondence address. EGRIP, 09.12.2026.
export const operator = {
  name: "Индивидуальный предприниматель Власов Андрей Вениаминович",
  inn: "760307948850",
  ogrnip: "326760000029550",
  registeredOn: "31.07.2026",
  registrar: "Управление Федеральной налоговой службы по Ярославской области",
};

// Contacts from the supplied original website: «Перая версия/контакты.png».
export const contact = {
  phone: "8 800 222 67 11",
  phoneHref: "tel:+78002226711",
  localPhone: "+7 (4852) 90-67-11",
  localPhoneHref: "tel:+74852906711",
  email: "906711@bk.ru",
  officeName: "Конструкторское бюро «ИСВО»",
  address: {
    postalCode: "150521",
    region: "Ярославская область",
    district: "Ярославский район",
    locality: "пос. Нагорный",
    street: "ул. Дорожная, д. 11",
    country: "RU",
  },
  // Use the hours in the original page's main contact block; its header/footer differ.
  workingHours: "Пн–Пт, 09:00–17:00",
  coordinates: { latitude: 57.564704, longitude: 39.834711 },
  emailHref: "mailto:906711@bk.ru?subject=" + encodeURIComponent("Запрос предложения"),
  projectEmailHref: "mailto:906711@bk.ru?subject=" + encodeURIComponent("Индивидуальный проект"),
  usedEquipmentEmailHref: "mailto:906711@bk.ru?subject=" + encodeURIComponent("Выкуп или обмен техники Б/У"),
  usedEquipmentAvailabilityEmailHref: "mailto:906711@bk.ru?subject=" + encodeURIComponent("Наличие техники Б/У"),
  sparePartsEmailHref: "mailto:906711@bk.ru?subject=" + encodeURIComponent("Подбор запасных частей"),
  serviceEmailHref: "mailto:906711@bk.ru?subject=" + encodeURIComponent("Сервисное обращение"),
};

export const postalAddress = [contact.address.postalCode, contact.address.region,
  contact.address.locality, contact.address.street].join(", ");

// The server includes the same wording and revision in the delivered message.
export const inquiryConsent = {
  version: "2026-12-20",
  label: "Даю согласие на обработку персональных данных для ответа на мой запрос.",
  text: [
    `Оператор — ${operator.name}, ${postalAddress}. Согласие даю добровольно. Оно касается моего сообщения, указанных мной имени, телефона и электронной почты, выбранной модели, даты и версии согласия.`,
    "Для рассмотрения запроса, подготовки предложения и связи со мной оператор может собирать, записывать, хранить, уточнять, использовать, передавать для доставки письма и удалять эти данные с применением средств автоматизации. Сайт размещён в Timeweb Cloud, для доставки используется Почта Mail.",
    `Согласие действует до завершения ответа и связанных с запросом переговоров или до отзыва. Отозвать его можно по адресу ${contact.email} или письмом по адресу оператора. Согласие не распространяется на рекламные рассылки.`,
  ],
};

const mapPoint = `${contact.coordinates.longitude},${contact.coordinates.latitude}`;
export const contactMap = {
  href: `https://yandex.ru/maps/?ll=${mapPoint}&z=16&pt=${mapPoint},pm2gnm`,
  routeHref: `https://yandex.ru/maps/?rtext=~${contact.coordinates.latitude},${contact.coordinates.longitude}&rtt=auto`,
};

export const equipmentNavigation = { label: "Техника", href: "/#equipment-selector" } as const;
export const usedEquipmentNavigation = { label: "Техника Б/У", href: "/used-equipment/" } as const;
export const individualProjectNavigation = { label: "Индивидуальный проект", href: "/individual-project/" } as const;
export const sparePartsNavigation = { label: "Запасные части и сервис", href: "/spare-parts-service/" } as const;
export const aboutNavigation = { label: "О компании", href: "/about/" } as const;
export const contactsNavigation = { label: "Контакты", href: "/contacts/" } as const;
export const requisitesNavigation = { label: "Реквизиты", href: "/requisites/" } as const;
export const privacyNavigation = { label: "Политика обработки персональных данных", href: "/privacy/" } as const;
export const navigation = [
  { label: "Главная", href: "/" },
  equipmentNavigation,
  usedEquipmentNavigation,
  individualProjectNavigation,
  aboutNavigation,
  sparePartsNavigation,
  contactsNavigation,
] as const;
