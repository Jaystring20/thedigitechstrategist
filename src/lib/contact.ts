/** The address already published on the Resume page and CV. */
export const EMAIL = 'jaydigitalstrategist@gmail.com';

/** Opens the visitor's own email app with the subject filled in. */
export const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
