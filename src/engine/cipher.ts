const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

/** Keyed alphabet: the keyword's letters (first use only), then the rest of the alphabet in order. */
export function keyedAlphabet(keyword: string): string {
  const seen = new Set<string>()
  let out = ''
  for (const ch of (keyword.toUpperCase() + ALPHABET)) {
    if (ch >= 'A' && ch <= 'Z' && !seen.has(ch)) {
      seen.add(ch)
      out += ch
    }
  }
  return out
}

export function encipher(plain: string, keyword: string): string {
  const key = keyedAlphabet(keyword)
  return plain
    .toUpperCase()
    .split('')
    .map((ch) => {
      const i = ALPHABET.indexOf(ch)
      return i < 0 ? ch : key[i]
    })
    .join('')
}

export function decipher(cipher: string, keyword: string): string {
  const key = keyedAlphabet(keyword)
  return cipher
    .toUpperCase()
    .split('')
    .map((ch) => {
      const i = key.indexOf(ch)
      return i < 0 ? ch : ALPHABET[i]
    })
    .join('')
}

/** Letters and digits only, upper-cased: how free-text answers are compared. */
export function normalize(s: string): string {
  return s.toUpperCase().replace(/[^A-Z0-9]/g, '')
}

export { ALPHABET }
