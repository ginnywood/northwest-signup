// Password rules, shared by the Account step (live checklist) and step validation.

export const PASSWORD_RULES_ERROR = "rules"

export type PasswordRule = { id: string; label: string; field: "password" | "confirmPassword"; met: (password: string, confirm: string) => boolean }

export const PASSWORD_RULES: PasswordRule[] = [
  { id: "length", label: "8 or more characters", field: "password", met: (p) => p.length >= 8 },
  { id: "case", label: "An uppercase and a lowercase letter", field: "password", met: (p) => /[a-z]/.test(p) && /[A-Z]/.test(p) },
  { id: "number", label: "A number", field: "password", met: (p) => /\d/.test(p) },
  { id: "match", label: "Both passwords match", field: "confirmPassword", met: (p, c) => c.length > 0 && c === p },
]

export const passwordRulesMet = (field: PasswordRule["field"], password: string, confirm: string) =>
  PASSWORD_RULES.filter((r) => r.field === field).every((r) => r.met(password, confirm))

// A random password that meets every rule.
export function generatePassword() {
  const sets = ["ABCDEFGHJKLMNPQRSTUVWXYZ", "abcdefghijkmnpqrstuvwxyz", "23456789", "!@#$%"]
  const all = sets.join("")
  const rand = (n: number) => crypto.getRandomValues(new Uint32Array(1))[0] % n
  const chars = [...sets.map((s) => s[rand(s.length)]), ...Array.from({ length: 12 }, () => all[rand(all.length)])]
  for (let i = chars.length - 1; i > 0; i--) {
    const j = rand(i + 1)
    ;[chars[i], chars[j]] = [chars[j], chars[i]]
  }
  return chars.join("")
}
