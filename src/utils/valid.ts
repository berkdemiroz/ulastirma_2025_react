export function validateEmail(email: string) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

export function validatePassword(password: string) {
  const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{6,12}$/;
  return re.test(String(password));
}

// name surname - valid - only letters and space - min 3 max 30 char - no number
export function validateName(name: string) {
  const re = /^(?=.*\s)(?=.{3,30}$)[a-zA-Z\s]+$/;
  return re.test(String(name));
}

// name surname - first char uppercase convert
export function formatName(name: string) {
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
}
