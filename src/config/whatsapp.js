// The floating WhatsApp button (components/chatbot/WhatsAppButton.js).
// number: country code + number, digits only (wa.me format).
export const WHATSAPP_NUMBER = "919952885799";
export const WHATSAPP_MESSAGE = "Hi Techzarinfo, I'd like to know more about your services.";

export const whatsappUrl = (message = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
