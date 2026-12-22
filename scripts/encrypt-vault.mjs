import { webcrypto } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const subtle = webcrypto.subtle;

const DEFAULT_PRIVATE_PROJECTS = [
  {
    id: 'prism-gallery',
    name: 'Prism Vault',
    subtitle: 'Prywatna biblioteka mediów (18+) z kamuflażem kalkulatora',
    folder: 'projects/prism-gallery',
    stack: ['Kotlin', 'Jetpack Compose', 'Android 12+', 'SQLCipher / AES'],
    status: 'Release APK (0.1.0)',
    tone: 'Prywatne archiwum & dyskretny interfejs',
    description:
      'Natywna aplikacja na Androida łącząca przeglądarkę wielu źródeł z szyfrowaną lokalnie biblioteką treści dla dorosłych. Wyposażona w w pełni działający kalkulator jako ekran startowy, który po wpisaniu ustalonego kodu odsłania właściwą kolekcję — bez reklam, trackerów i zewnętrznej analityki.'
  },
  {
    id: 'grareligijna',
    name: 'LoveMe (Archiwum Flash)',
    subtitle: 'Interaktywna produkcja adult / romance z ery Macromedia Flash',
    folder: 'projects/grareligijna',
    stack: ['ActionScript / SWF', 'Adobe Flash Projector', 'loveme.exe'],
    status: 'Archiwum lokalne',
    tone: 'Klasyka SWF · 18+',
    description:
      'Zachowana w lokalnym archiwum klasyczna, pikantna gra przeglądarkowo-desktopowa z epoki Macromedia Flash (spakowana jako standalone loveme.exe oraz źródłowy plik loveme.swf). Zabezpieczona przed przypadkowym uruchomieniem i odseparowana w strefie prywatnej.'
  }
];

async function encryptPayload(password, data) {
  const enc = new TextEncoder();
  const salt = webcrypto.getRandomValues(new Uint8Array(16));
  const iv = webcrypto.getRandomValues(new Uint8Array(12));

  const keyMaterial = await subtle.importKey(
    'raw',
    enc.encode(password),
    'PBKDF2',
    false,
    ['deriveKey']
  );

  const key = await subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations: 250000,
      hash: 'SHA-256'
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt']
  );

  const ciphertext = await subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    enc.encode(JSON.stringify(data))
  );

  return {
    v: 1,
    kdf: 'PBKDF2-SHA256',
    iterations: 250000,
    salt: Buffer.from(salt).toString('base64'),
    iv: Buffer.from(iv).toString('base64'),
    ciphertext: Buffer.from(ciphertext).toString('base64')
  };
}

const password = process.argv[2] || 'kripusek-vault-2026';
const inputJsonPath = process.argv[3];
const data = inputJsonPath
  ? JSON.parse(readFileSync(resolve(inputJsonPath), 'utf8'))
  : DEFAULT_PRIVATE_PROJECTS;

const encrypted = await encryptPayload(password, data);
const outPath = resolve(import.meta.dirname, '..', 'vault-payload.json');
writeFileSync(outPath, JSON.stringify(encrypted, null, 2) + '\n', 'utf8');
console.log(`Encrypted ${data.length} private entries -> ${outPath}`);
