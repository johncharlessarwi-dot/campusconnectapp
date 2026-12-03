/** Select only own, plain-data entries explicitly associated with the requested campus. */
export function selectCampusDataset<T>(source: Record<string, T[]> | undefined, acronym: string): T[] {
  try {
    if (!source || typeof acronym !== 'string') return [];
    const campus = acronym.trim().toLowerCase();
    if (!/^[a-z0-9_-]{1,32}$/.test(campus)) return [];
    const prototype = Object.getPrototypeOf(source);
    if (prototype !== Object.prototype && prototype !== null) return [];

    const descriptor = Object.getOwnPropertyDescriptor(source, campus);
    if (!descriptor || !Object.hasOwn(descriptor, 'value') || !Array.isArray(descriptor.value)) return [];
    const values = descriptor.value as T[];
    const lengthDescriptor = Object.getOwnPropertyDescriptor(values, 'length');
    const length = lengthDescriptor && Object.hasOwn(lengthDescriptor, 'value') ? lengthDescriptor.value : -1;
    if (!Number.isSafeInteger(length) || length < 0 || length > 10000) return [];

    const result: T[] = [];
    for (let index = 0; index < length; index += 1) {
      const item = Object.getOwnPropertyDescriptor(values, String(index));
      if (!item || !Object.hasOwn(item, 'value')) return [];
      result.push(item.value as T);
    }
    return result;
  } catch {
    return [];
  }
}
