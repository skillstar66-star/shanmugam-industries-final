export const CONTACT_INFO = {
  companyName: 'Shanmugam Industries™',
  phone: '+91 8925845873',
  phoneHref: 'tel:+918925845873',
  whatsappNumber: '918925845873',
  whatsappUrl: 'https://wa.me/918925845873',
  email: 'office@shanmugamindustries.in',
  emailHref: 'mailto:office@shanmugamindustries.in',
  address: '5/3 Manivilas St, President Colony, Karamadai, 641104',
  businessHours: '9:30 AM – 6:30 PM',
  website: 'www.shanmugamindustries.in',
} as const;

export const getWhatsAppUrl = (message: string): string =>
  `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
