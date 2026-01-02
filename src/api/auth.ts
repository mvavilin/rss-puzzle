export const loginStorageKey = 'user';

export interface User {
  firstName: string;
  surname: string;
}

export const getUser = (): User | null => {
  const userStr = localStorage.getItem(loginStorageKey);
  if (!userStr) return null;
  try {
    const parsed = JSON.parse(userStr);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      typeof parsed.firstName === 'string' &&
      typeof parsed.surname === 'string'
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
};

export const setUser = (user: User): void => {
  localStorage.setItem(loginStorageKey, JSON.stringify(user));
};

export const removeUser = (): void => {
  localStorage.removeItem(loginStorageKey);
};

export const isLoggedIn = (): boolean => !!getUser();
