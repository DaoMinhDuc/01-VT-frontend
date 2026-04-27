/**
 * Chuyển số thành chữ tiếng Việt (dùng trên client)
 * Ví dụ: 1250000 → "Một triệu hai trăm năm mươi nghìn đồng"
 */
const ones = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
const teens = ['mười', 'mười một', 'mười hai', 'mười ba', 'mười bốn', 'mười lăm', 'mười sáu', 'mười bảy', 'mười tám', 'mười chín'];
const tens = ['', 'mười', 'hai mươi', 'ba mươi', 'bốn mươi', 'năm mươi', 'sáu mươi', 'bảy mươi', 'tám mươi', 'chín mươi'];

function readHundreds(n: number): string {
  const h = Math.floor(n / 100);
  const t = Math.floor((n % 100) / 10);
  const u = n % 10;
  let result = '';
  if (h > 0) { result += ones[h] + ' trăm'; if (t === 0 && u > 0) result += ' lẻ'; else if (t > 0 || u > 0) result += ' '; }
  if (t === 1) { result += teens[u]; }
  else if (t > 1) { result += tens[t]; if (u === 5) result += ' lăm'; else if (u > 0) result += ' ' + ones[u]; }
  else if (u > 0) { result += ones[u]; }
  return result.trim();
}

export function numberToWords(amount: number): string {
  if (!amount || amount === 0) return 'Không đồng';
  const n = Math.floor(Math.abs(amount));
  const groups = [
    { v: Math.floor(n / 1_000_000_000_000), u: 'nghìn tỷ' },
    { v: Math.floor((n % 1_000_000_000_000) / 1_000_000_000), u: 'tỷ' },
    { v: Math.floor((n % 1_000_000_000) / 1_000_000), u: 'triệu' },
    { v: Math.floor((n % 1_000_000) / 1_000), u: 'nghìn' },
    { v: n % 1_000, u: '' },
  ];
  const parts: string[] = [];
  for (const g of groups) {
    if (g.v > 0) parts.push(g.u ? readHundreds(g.v) + ' ' + g.u : readHundreds(g.v));
  }
  if (!parts.length) return 'Không đồng';
  const result = parts.join(' ');
  return result.charAt(0).toUpperCase() + result.slice(1) + ' đồng';
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('vi-VN').format(n);
}
