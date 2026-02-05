const arabicWords = [
  'الملكة',      // The Queen
  'فاطمة',       // Fatima
  'النور',       // The Light
  'السحر',       // The Magic
  'الأميرة',     // The Princess
  'الجمال',      // The Beauty
  'الورد',       // The Rose
  'اللؤلؤة',     // The Pearl
  'الياسمين',    // The Jasmine
  'القمر',       // The Moon
  'النجمة',      // The Star
  'الشمس',       // The Sun
  'الحرير',      // The Silk
  'المخمل',      // The Velvet
  'الدانتيل',    // The Lace
  'الأناقة',     // The Elegance
  'الرقة',       // The Softness
  'السلطانة',    // The Sultana
  'الخليجية',    // The Gulf
  'العربية',     // The Arabian
  'الكلاسيك',    // The Classic
  'المودرن',     // The Modern
  'الفخامة',     // The Luxury
  'البساطة',     // The Simplicity
  'الليل',       // The Night
  'الفجر',       // The Dawn
  'السماء',      // The Sky
  'البحر',       // The Sea
  'الذهب',       // The Gold
  'الفضة',       // The Silver
];

// Create a deterministic but seemingly random name based on SKU
export function getArabicName(sku) {
  // Use SKU to generate a consistent index
  let hash = 0;
  for (let i = 0; i < sku.length; i++) {
    const char = sku.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }

  const index = Math.abs(hash) % arabicWords.length;
  return `عباية ${arabicWords[index]}`;
}
