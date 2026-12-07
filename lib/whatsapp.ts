export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919392596275";
export const WHATSAPP_MESSAGE = "Hi Godarodi Rusulu! I'd like to know more about your products.";
export const whatsappUrl = (message = WHATSAPP_MESSAGE) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
