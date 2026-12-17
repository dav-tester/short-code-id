export type AlphabetName = 'base32' | 'base58' | 'alphanumeric' | 'numeric' | 'lower';

export declare const ALPHABETS: Record<AlphabetName, string>;

export interface Defaults {
  length: number;
  alphabet: AlphabetName | string;
}

/** Random identifier of `length` characters (default from getDefaults()). */
export declare function generate(length?: number, alphabet?: AlphabetName | string): string;

/** True when every character of `id` belongs to the alphabet. */
export declare function isValid(id: string, alphabet?: AlphabetName | string): boolean;

/** Encode a non-negative integer with the alphabet. */
export declare function encodeNumber(value: number, alphabet?: AlphabetName | string): string;

/** Decode a code produced by encodeNumber back to an integer. */
export declare function decodeNumber(code: string, alphabet?: AlphabetName | string): number;

export declare function getDefaults(): Defaults;
