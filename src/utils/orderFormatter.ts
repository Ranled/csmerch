import { Product, SHOP_CONFIG } from '../data/catalog';

export interface CartItem {
  key: string;
  product: Product;
  variantLabel: string;
  quantity: number;
}

export interface CustomerNote {
  name: string;
  note: string;
}

export function buildOrderMessage(items: CartItem[], customer?: CustomerNote): string {
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const originalTotal = items.reduce((sum, i) => sum + i.product.originalPrice * i.quantity, 0);
  const saved = Math.max(0, originalTotal - total);

  const lines: string[] = [
    `🎄 Hi ${SHOP_CONFIG.name}! I'd like to order from the Limited-Time 75% OFF Christmas Drop:`,
    '',
  ];

  items.forEach((item, idx) => {
    const subtotal = item.product.price * item.quantity;
    const variantPart = item.variantLabel
      ? ` (${item.product.variantLabel}: ${item.variantLabel})`
      : '';
    lines.push(`${idx + 1}. ${item.product.name}${variantPart} × ${item.quantity} — ₱${subtotal}`);
  });

  lines.push('');
  lines.push('────────────────');
  lines.push(`Total: ₱${total.toLocaleString()} (Was ₱${originalTotal.toLocaleString()} · Saved ₱${saved.toLocaleString()} / 75% OFF)`);

  if (customer?.name.trim()) {
    lines.push(`Buyer: ${customer.name.trim()}`);
  }
  if (customer?.note.trim()) {
    lines.push(`Note / Pickup: ${customer.note.trim()}`);
  }

  lines.push('');
  lines.push('Please confirm availability & payment/pickup details. Thank you! 🎁');

  return lines.join('\n');
}

export function getMessengerUrl(message: string): string {
  return `${SHOP_CONFIG.messengerDmBase}?text=${encodeURIComponent(message)}`;
}

export async function copyTextReliable(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to textarea fallback
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
