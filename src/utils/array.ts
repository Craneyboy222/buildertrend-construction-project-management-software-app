export const unique = (array: any[]): any[] => {
  return Array.from(new Set(array));
};

export const flatten = (array: any[]): any[] => {
  return array.reduce((acc, val) => acc.concat(Array.isArray(val) ? flatten(val) : val), []);
};