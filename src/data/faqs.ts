
export interface FAQ {
  question: string
  answer: string
  category: string
}

export const faqs: FAQ[] = [
  {
    category: 'GENERAL',
    question: 'What services does 123SIGNART provide?',
    answer:
      '123SIGNART provides signage and branding solutions, including flex and digital printing, banners, acrylic letters, LED signage, ACP fabrication, neon signs, vinyl printing, visiting cards, name plates and cutting services.',
  },
  {
    category: 'GENERAL',
    question: 'How can I enquire about a signage project?',
    answer:
      'You can visit our Contact page and submit the enquiry form. Share your name, contact number, required service and project details so we can understand your requirements.',
  },
  {
    category: 'DESIGN & CUSTOMISATION',
    question: 'Can I request a customised signage design?',
    answer:
      'Yes. You can share your preferred design, logo, reference images, dimensions and other requirements. The design details can then be discussed before the project is confirmed.',
  },
  {
    category: 'DESIGN & CUSTOMISATION',
    question: 'What if I do not have a ready design?',
    answer:
      'You can still submit your project requirements. Share the business name, type of signage and any design references you have so the design requirements can be discussed.',
  },
  {
    category: 'PROJECT REQUIREMENTS',
    question: 'What details should I share for a quotation?',
    answer:
      'Share the service you need, approximate dimensions, quantity, design or logo if available, material preferences and project location where relevant. More details help us understand your requirements.',
  },
  {
    category: 'PROJECT REQUIREMENTS',
    question: 'Can I request a particular size?',
    answer:
      'Yes. Mention your required width, height and other relevant measurements in your enquiry. Final dimensions and specifications should be confirmed before production.',
  },
  {
    category: 'PROJECT REQUIREMENTS',
    question: 'How long does a signage project take?',
    answer:
      'The time required depends on the type of signage, dimensions, design complexity, materials and project requirements. Please share your details to discuss the expected timeline.',
  },
  {
    category: 'ORDERS & ENQUIRIES',
    question: 'How can I check the price of a service?',
    answer:
      'Pricing depends on the selected service, size, material, quantity and design requirements. Submit an enquiry with these details to discuss your project quotation.',
  },
  {
    category: 'ORDERS & ENQUIRIES',
    question: 'Can I discuss my project through WhatsApp?',
    answer:
      'Yes. You can contact 123SIGNART through the WhatsApp option available on the website to discuss your requirements.',
  },
  {
    category: 'ORDERS & ENQUIRIES',
    question: 'Can I enquire about more than one service?',
    answer:
      'Yes. Mention all the services you need in your enquiry message so that the requirements can be discussed together.',
  },
]
