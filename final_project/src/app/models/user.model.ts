// משתמש כמו שהשרת מחזיר אותו. אין בו סיסמה
export interface User {
  id: number;
  name: string;
  fullName: string;
  role: 'Admin' | 'User';
}

// מה ששולחים לשרת בהתחברות
export interface LoginData {
  name: string;
  password: string;
}

// מה ששולחים לשרת בהרשמה
export interface RegisterData {
  name: string;
  password: string;
  firstName: string;
  lastName: string;
}