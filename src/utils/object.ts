/* Object utilities */
import { cloneDeep, isEqual } from 'lodash';

export function deepClone<T>(obj: T): T {
  return cloneDeep(obj);
}

export function areObjectsEqual(obj1: any, obj2: any): boolean {
  return isEqual(obj1, obj2);
}