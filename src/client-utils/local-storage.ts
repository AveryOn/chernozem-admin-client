/**
 * Ключи по которым хранятся все записи в LocalStorage
 */
export enum LocalStorageKeys {
  'panel-menu' = 'panel-menu',
  'appearance-mode' = 'appearance-mode',
}

/** Записать значение в LocalStorage */
export function setValueToLocalStorage(key: LocalStorageKeys, value: any) {
  try {
    if (typeof value === 'object') {
      value = JSON.stringify(value)
    }
    localStorage.setItem(key, value)
  }
  catch (err) {
    console.error('setValueToLocalStorage', err)
  }
}

/** Прочитать значение с LocalStorage */
export function getValueFromLocalStorage<T>(key: LocalStorageKeys): T | null {
  let value = localStorage.getItem(key)
  if (!value) {
    return null
  }

  // Если значение объект в строке то достать его
  try {
    value = JSON.parse(value)
  }
  catch { }

  return value as T
}
