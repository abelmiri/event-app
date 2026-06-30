# Contexts

- `ThemeProvider` owns the persisted visual theme and synchronizes it with the
  document. Consume it through `useTheme`.
- `AuthProvider` owns the OTP challenge, restored session, public profile and
  user role. Consume it through `useAuth`.

Only public user data is persisted by the basic authentication provider. Access
tokens and other secrets must be managed by the eventual authentication API,
preferably with secure HTTP-only cookies.
