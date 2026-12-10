// The original logo artwork reads "meditaton". This inserts the "i" glyph that already exists in the
// same word ("med-i-taton") after the second "t", shifting the rest of the tagline right.
// Coordinates are for the logo trimmed with sharp().trim() (1923 × 470).
import sharp from 'sharp';

export async function fixLogoTypo(input) {
  const { data, info } = await sharp(input).trim().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  if (W !== 1923 || H !== 470) throw new Error(`unexpected logo size ${W}x${H}`);
  const SHIFT = 33;          // i width (22) + gaps
  const CUT = 1527;          // gap between "t" (…1524) and "o" (1529…)
  const BAND = 236;          // tagline rows start below the wordmark
  const I0 = 1372, I1 = 1405; // "i" glyph with its clear gaps
  const I_AT = 1526;         // i lands at 1532, matching the d→i spacing
  const NW = W + SHIFT;
  const out = Buffer.alloc(NW * H * 4);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const s = (y * W + x) * 4;
      const nx = y >= BAND && x >= CUT ? x + SHIFT : x;
      data.copy(out, (y * NW + nx) * 4, s, s + 4);
    }
    if (y >= BAND) {
      for (let x = I0; x <= I1; x++) {
        const s = (y * W + x) * 4;
        data.copy(out, (y * NW + I_AT + (x - I0)) * 4, s, s + 4);
      }
    }
  }
  return sharp(out, { raw: { width: NW, height: H, channels: 4 } }).png().toBuffer();
}
