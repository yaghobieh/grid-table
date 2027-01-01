import {
  CRC_POLYNOMIAL,
  ZIP_CENTRAL_HEADER,
  ZIP_DOS_DATE,
  ZIP_END_HEADER,
  ZIP_LOCAL_HEADER,
  ZIP_UTF8_FLAG,
  ZIP_VERSION,
} from '@constants/xlsx.const';

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let value = n;
  for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? CRC_POLYNOMIAL ^ (value >>> 1) : value >>> 1;
  return value >>> 0;
});

export function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

const record = (size: number, fields: Array<[offset: number, bytes: 2 | 4, value: number]>) => {
  const out = new Uint8Array(size);
  const view = new DataView(out.buffer);
  fields.forEach(([offset, bytes, value]) =>
    bytes === 2 ? view.setUint16(offset, value, true) : view.setUint32(offset, value, true),
  );
  return out;
};

const concat = (parts: Uint8Array[]): Uint8Array<ArrayBuffer> => {
  const out = new Uint8Array(parts.reduce((total, part) => total + part.length, 0));
  let offset = 0;
  parts.forEach((part) => {
    out.set(part, offset);
    offset += part.length;
  });
  return out;
};

/** Uncompressed ("stored") ZIP archive. */
export function buildZip(files: Record<string, string>): Uint8Array<ArrayBuffer> {
  const encoder = new TextEncoder();
  const locals: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  Object.entries(files).forEach(([path, content]) => {
    const name = encoder.encode(path);
    const data = encoder.encode(content);
    const crc = crc32(data);
    const local = record(30, [
      [0, 4, ZIP_LOCAL_HEADER], [4, 2, ZIP_VERSION], [6, 2, ZIP_UTF8_FLAG], [12, 2, ZIP_DOS_DATE],
      [14, 4, crc], [18, 4, data.length], [22, 4, data.length], [26, 2, name.length],
    ]);
    const entry = record(46, [
      [0, 4, ZIP_CENTRAL_HEADER], [4, 2, ZIP_VERSION], [6, 2, ZIP_VERSION], [8, 2, ZIP_UTF8_FLAG],
      [14, 2, ZIP_DOS_DATE], [16, 4, crc], [20, 4, data.length], [24, 4, data.length],
      [28, 2, name.length], [42, 4, offset],
    ]);
    locals.push(local, name, data);
    central.push(entry, name);
    offset += local.length + name.length + data.length;
  });
  const directory = concat(central);
  const count = Object.keys(files).length;
  const end = record(22, [
    [0, 4, ZIP_END_HEADER], [8, 2, count], [10, 2, count], [12, 4, directory.length], [16, 4, offset],
  ]);
  return concat([...locals, directory, end]);
}
