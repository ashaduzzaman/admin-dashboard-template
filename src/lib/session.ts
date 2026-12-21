// A stand-in for authentication: it remembers who "signed in" in localStorage and
// never talks to a server. Replace it with your own session when you add an API.

export interface SessionUser {
  name: string;
  email: string;
  role: string;
}

const KEY = "demo-session";
const listeners = new Set<() => void>();

export function subscribeSession(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** The stored text, so an unchanged session is an unchanged value. "" when signed out. */
export function sessionSnapshot() {
  return localStorage.getItem(KEY) ?? "";
}

export function parseSession(raw: string): SessionUser | null {
  if (!raw) return null;
  try {
    const user = JSON.parse(raw) as Partial<SessionUser>;
    if (typeof user.name !== "string" || typeof user.email !== "string") return null;
    return { name: user.name, email: user.email, role: user.role ?? "Member" };
  } catch {
    return null;
  }
}

export function signIn(user: SessionUser) {
  localStorage.setItem(KEY, JSON.stringify(user));
  listeners.forEach((listener) => listener());
}

export function signOut() {
  localStorage.removeItem(KEY);
  listeners.forEach((listener) => listener());
}
