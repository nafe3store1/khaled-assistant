// memory.js — كل اللي بيتحفظ عن المستخدم، في مكان واحد عشان يتحرك بعدين بسهولة
const KEY = 'khaled_memory_v1';

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function write(arr) {
  try {
    localStorage.setItem(KEY, JSON.stringify(arr));
  } catch (e) {}
}

export function list() {
  return read();
}

export function add(text) {
  const t = String(text || '').trim();
  if (!t) return read();
  const arr = read();
  if (!arr.some((x) => x === t)) arr.push(t);
  write(arr);
  return arr;
}

export function remove(text) {
  const arr = read().filter((x) => x !== text);
  write(arr);
  return arr;
}

export function clear() {
  write([]);
  return [];
}

// بنبعت بس السطور اللي ليها علاقة بالسؤال
export function relevant(question) {
  const arr = read();
  if (!arr.length) return '';
  const words = String(question || '')
    .replace(/[؟?!.،,]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3);
  if (!words.length) return '';
  const hits = arr.filter((line) => words.some((w) => line.indexOf(w) !== -1));
  return hits.slice(0, 6).join(' | ');
}
