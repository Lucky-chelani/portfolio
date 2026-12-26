/**
 * Faithful TypeScript mirror of Lucky Chelani's `indian_input_formatter`
 * Dart package (pub.dev · 160/160 pub points).
 *
 * Verhoeff & Luhn Mod-36 tables and validation contracts match:
 * https://github.com/Lucky-chelani/indian_input_formatter
 */

export type FormatterId =
  | "aadhaar"
  | "pan"
  | "gstin"
  | "ifsc"
  | "upi"
  | "phone"
  | "pincode"
  | "currency";

export interface FormatterSpec {
  id: FormatterId;
  label: string;
  dartClass: string;
  pattern: string;
  description: string;
  algorithmNote: string;
  placeholder: string;
  validSample: string;
  invalidSample: string;
  inputMode: "numeric" | "text" | "decimal" | "tel";
}

export const FORMATTER_SPECS: FormatterSpec[] = [
  {
    id: "aadhaar",
    label: "Aadhaar",
    dartClass: "AadhaarInputFormatter()",
    pattern: "1234 5678 9012",
    description: "Groups 12 digits into 4-4-4 blocks while preserving cursor offset.",
    algorithmNote: "Verhoeff dihedral D₅ checksum validates the 12th digit.",
    placeholder: "Type 12 digits…",
    validSample: "234123412346",
    invalidSample: "234123412347",
    inputMode: "numeric",
  },
  {
    id: "gstin",
    label: "GSTIN",
    dartClass: "GstinInputFormatter()",
    pattern: "27AAAPZ2318J1ZI",
    description: "Uppercases and clamps to 15 alphanumeric characters with strict structure.",
    algorithmNote: "Official Luhn Mod-36 checksum verifies the 15th character.",
    placeholder: "27AAAPZ2318J1Z…",
    validSample: "27AAPFU0939F1ZV",
    invalidSample: "27AAPFU0939F1ZW",
    inputMode: "text",
  },
  {
    id: "pan",
    label: "PAN",
    dartClass: "PanInputFormatter()",
    pattern: "ABCDE1234F",
    description: "Enforces letter/digit positions (5 letters · 4 digits · 1 letter).",
    algorithmNote: "Matches ^[A-Z]{5}[0-9]{4}[A-Z]$.",
    placeholder: "ABCDE1234F",
    validSample: "ABCDE1234F",
    invalidSample: "AB12E1234F",
    inputMode: "text",
  },
  {
    id: "currency",
    label: "INR (₹)",
    dartClass: "IndianCurrencyInputFormatter()",
    pattern: "₹12,34,567.50",
    description: "Formats Indian numbering system (thousands, then pairs of lakhs/crores).",
    algorithmNote: "Pure regex-free digit grouping preserving decimals.",
    placeholder: "1234567.50",
    validSample: "12345678.50",
    invalidSample: "0",
    inputMode: "decimal",
  },
  {
    id: "ifsc",
    label: "IFSC",
    dartClass: "IfscInputFormatter()",
    pattern: "HDFC0001234",
    description: "Uppercases bank code + reserved '0' + 6-character branch identifier.",
    algorithmNote: "Matches ^[A-Z]{4}0[A-Z0-9]{6}$.",
    placeholder: "HDFC0001234",
    validSample: "HDFC0001234",
    invalidSample: "HDFC1001234",
    inputMode: "text",
  },
  {
    id: "upi",
    label: "UPI ID",
    dartClass: "UpiIdInputFormatter()",
    pattern: "name@bank",
    description: "Strips illegal whitespace/symbols for Virtual Payment Addresses.",
    algorithmNote: "Matches ^[a-zA-Z0-9.-_]{2,}@[a-zA-Z]{2,}$.",
    placeholder: "lucky@okaxis",
    validSample: "lucky.chelani@okaxis",
    invalidSample: "lucky@",
    inputMode: "text",
  },
  {
    id: "phone",
    label: "+91 Phone",
    dartClass: "IndianPhoneInputFormatter()",
    pattern: "+91 98765 43210",
    description: "Formats 10-digit Indian mobile numbers with +91 country spacing.",
    algorithmNote: "Enforces leading digit 6–9 and strips leading 0/+91.",
    placeholder: "9876543210",
    validSample: "9876543210",
    invalidSample: "5123456789",
    inputMode: "tel",
  },
  {
    id: "pincode",
    label: "PIN Code",
    dartClass: "PincodeInputFormatter()",
    pattern: "462001",
    description: "Clamps strictly to 6 digits with non-zero postal circle prefix.",
    algorithmNote: "Matches ^[1-9]\\d{5}$.",
    placeholder: "462001",
    validSample: "462001",
    invalidSample: "062001",
    inputMode: "numeric",
  },
];

// Verhoeff dihedral multiplication table D5 (from lib/src/validators/checksums/verhoeff.dart)
const VERHOEFF_D = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
  [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
  [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
  [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
  [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
  [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
  [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
  [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
];

// Verhoeff permutation table
const VERHOEFF_P = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
  [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
  [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
  [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
  [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
  [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
  [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
];

const MOD36_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function validateVerhoeff(digits: string): { valid: boolean; finalState: number } {
  let c = 0;
  const reversed = digits.split("").reverse();
  for (let i = 0; i < reversed.length; i++) {
    const d = Number.parseInt(reversed[i], 10);
    if (Number.isNaN(d)) return { valid: false, finalState: -1 };
    c = VERHOEFF_D[c][VERHOEFF_P[i % 8][d]];
  }
  return { valid: c === 0, finalState: c };
}

export function validateLuhnMod36(code: string): {
  valid: boolean;
  expected: string;
  actual: string;
} {
  const input = code.toUpperCase();
  if (input.length !== 15) return { valid: false, expected: "?", actual: input[14] ?? "" };
  const n = MOD36_ALPHABET.length;
  let total = 0;

  for (let i = 0; i < 14; i++) {
    const codePoint = MOD36_ALPHABET.indexOf(input[i]);
    if (codePoint === -1) return { valid: false, expected: "?", actual: input[14] };
    const factor = i % 2 !== 0 ? 2 : 1;
    const product = codePoint * factor;
    total += Math.floor(product / n) + (product % n);
  }

  const checkCode = (n - (total % n)) % n;
  const expected = MOD36_ALPHABET[checkCode];
  return { valid: expected === input[14], expected, actual: input[14] };
}

export function formatIndianValue(id: FormatterId, raw: string): string {
  switch (id) {
    case "aadhaar": {
      const digits = raw.replace(/\D/g, "").slice(0, 12);
      return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
    }
    case "pan": {
      return raw
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "")
        .slice(0, 10);
    }
    case "gstin": {
      return raw
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "")
        .slice(0, 15);
    }
    case "ifsc": {
      return raw
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "")
        .slice(0, 11);
    }
    case "upi": {
      return raw.replace(/[^a-zA-Z0-9.\-_@]/g, "").slice(0, 48);
    }
    case "phone": {
      let digits = raw.replace(/\D/g, "");
      if (digits.length > 10 && digits.startsWith("91")) {
        digits = digits.slice(2);
      } else if (digits.length > 10 && digits.startsWith("0")) {
        digits = digits.slice(1);
      }
      digits = digits.slice(0, 10);
      if (digits.length === 0) return "";
      if (digits.length <= 5) return `+91 ${digits}`;
      return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
    }
    case "pincode": {
      return raw.replace(/\D/g, "").slice(0, 6);
    }
    case "currency": {
      const cleaned = raw.replace(/[^\d.]/g, "");
      if (!cleaned) return "";
      const [intRaw, ...rest] = cleaned.split(".");
      const intPart = intRaw.replace(/^0+(?=\d)/, "");
      if (!intPart && rest.length === 0) return "";
      const lastThree = intPart.slice(-3);
      const other = intPart.slice(0, -3);
      const grouped = other
        ? `${other.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${lastThree}`
        : lastThree || "0";
      const decPart = rest.length > 0 ? `.${rest.join("").slice(0, 2)}` : "";
      return `₹${grouped}${decPart}`;
    }
  }
}

export interface ValidationResult {
  status: "idle" | "valid" | "invalid";
  message: string;
  detail?: string;
}

export function validateIndianValue(id: FormatterId, formatted: string): ValidationResult {
  if (!formatted.trim()) {
    return { status: "idle", message: "Waiting for input or pick a sample below." };
  }

  switch (id) {
    case "aadhaar": {
      const digits = formatted.replace(/\D/g, "");
      if (digits.length !== 12) {
        return {
          status: "invalid",
          message: `Aadhaar must be 12 digits (${digits.length}/12).`,
        };
      }
      const res = validateVerhoeff(digits);
      return res.valid
        ? {
            status: "valid",
            message: "Valid Aadhaar — Verhoeff checksum passed.",
            detail: `D₅ final state = ${res.finalState}`,
          }
        : {
            status: "invalid",
            message: "Invalid Aadhaar number — checksum mismatch.",
            detail: `D₅ final state = ${res.finalState} (expected 0)`,
          };
    }
    case "pan": {
      const v = formatted.trim().toUpperCase();
      return /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(v)
        ? { status: "valid", message: "Valid PAN format.", detail: "5 letters · 4 digits · 1 letter" }
        : { status: "invalid", message: "Invalid PAN format (expected ABCDE1234F)." };
    }
    case "gstin": {
      const v = formatted.trim().toUpperCase();
      if (v.length !== 15) {
        return { status: "invalid", message: `GSTIN must be 15 characters (${v.length}/15).` };
      }
      if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v)) {
        return { status: "invalid", message: "Invalid GSTIN structure." };
      }
      const res = validateLuhnMod36(v);
      return res.valid
        ? {
            status: "valid",
            message: "Valid GSTIN — Luhn Mod-36 passed.",
            detail: `Check digit '${res.actual}' === expected '${res.expected}'`,
          }
        : {
            status: "invalid",
            message: "Invalid GSTIN checksum.",
            detail: `Got '${res.actual}', expected '${res.expected}'`,
          };
    }
    case "ifsc": {
      const v = formatted.trim().toUpperCase();
      return /^[A-Z]{4}0[A-Z0-9]{6}$/.test(v)
        ? { status: "valid", message: "Valid IFSC code.", detail: `Bank: ${v.slice(0, 4)} · Branch: ${v.slice(5)}` }
        : { status: "invalid", message: "Invalid IFSC (5th character must be '0')." };
    }
    case "upi": {
      const v = formatted.trim();
      return /^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/.test(v)
        ? { status: "valid", message: "Valid UPI handle.", detail: `PSP: @${v.split("@")[1]}` }
        : { status: "invalid", message: "Invalid UPI ID (expected handle@bank)." };
    }
    case "phone": {
      let digits = formatted.replace(/\D/g, "");
      if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
      if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
      if (digits.length !== 10) {
        return { status: "invalid", message: `Phone must be 10 digits (${digits.length}/10).` };
      }
      return /^[6-9]\d{9}$/.test(digits)
        ? { status: "valid", message: "Valid Indian mobile number.", detail: "Leading digit in 6–9" }
        : { status: "invalid", message: "Indian mobile numbers must start with 6–9." };
    }
    case "pincode": {
      const v = formatted.trim();
      return /^[1-9]\d{5}$/.test(v)
        ? { status: "valid", message: "Valid Indian PIN code.", detail: `Postal circle: ${v[0]}` }
        : { status: "invalid", message: "Invalid PIN code (6 digits, cannot start with 0)." };
    }
    case "currency": {
      const num = Number.parseFloat(formatted.replace(/[₹,]/g, ""));
      if (Number.isNaN(num) || num <= 0) {
        return { status: "invalid", message: "Enter a positive INR amount." };
      }
      let scale = `${num.toLocaleString("en-IN")}`;
      if (num >= 10000000) scale = `${(num / 10000000).toFixed(2)} Cr`;
      else if (num >= 100000) scale = `${(num / 100000).toFixed(2)} Lakh`;
      return {
        status: "valid",
        message: "Formatted using Indian lakh/crore grouping.",
        detail: `Readable: ₹${scale}`,
      };
    }
  }
}
