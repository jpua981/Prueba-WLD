// src/lib/token-logos.ts

/**
 * Devuelve el logo del token o una imagen SVG con su inicial si no tiene logo.
 */
export function tokenLogoOrLetter(logo?: string | null, symbol?: string): string {
  if (logo && logo.startsWith("http")) {
    return logo;
  }

  const first = symbol?.[0]?.toUpperCase() ?? "?";
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'>
      <rect width='100' height='100' fill='#18181b'/>
      <text x='50%' y='55%' font-size='48' font-family='sans-serif' text-anchor='middle' fill='white'>
        ${first}
      </text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}
