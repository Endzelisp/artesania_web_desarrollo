import { Eye, EyeOff, LogOut } from 'lucide-react';
import { useState, type FormEvent } from 'react';

const TEMP_USER = 'admin';
const TEMP_PASS = '1234';

export function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (username.trim() === TEMP_USER && password === TEMP_PASS) {
      setIsAuthenticated(true);
      setErrorMessage(null);
      setUsername('');
      setPassword('');
      return;
    }

    setErrorMessage('Usuario o contraseña incorrectos. Verifica los datos e intenta de nuevo.');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setErrorMessage(null);
    setPassword('');
    setShowPassword(false);
  };

  if (isAuthenticated) {
    return (
      <section
        id="admin-panel"
        className="py-12 sm:py-16 min-h-[70vh] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-gres-border">
          <div className="space-y-1.5">
            <p className="text-xs uppercase tracking-[0.16em] text-gres-glaze font-semibold">
              Administración de taller
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-normal text-gres-ink">
              Panel del taller
            </h1>
            <p className="text-sm text-gres-muted">
              Espacio base listo para gestionar piezas, fotografías, precios e inventario.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2.5 rounded-full bg-gres-surface border border-gres-border text-xs sm:text-sm font-medium text-gres-ink hover:bg-gres-elevated transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            <LogOut className="w-4 h-4 text-gres-muted" strokeWidth={1.75} aria-hidden="true" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      id="admin-login"
      className="py-14 sm:py-20 min-h-[70vh] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center"
    >
      <div className="w-full max-w-md bg-gres-surface border border-gres-border rounded-[1.75rem] p-6 sm:p-8 shadow-ceramic space-y-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.16em] text-gres-glaze font-semibold">
            Acceso privado
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-gres-ink">
            Administración del taller
          </h1>
          <p className="text-sm text-gres-muted leading-relaxed">
            Ingresa tus credenciales para acceder al espacio de gestión de la tienda.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="adminUsername"
              className="block text-xs font-medium text-gres-ink mb-1.5"
            >
              Usuario
            </label>
            <input
              id="adminUsername"
              name="username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="admin"
              className="w-full px-3.5 py-2.5 rounded-xl bg-gres-bg border border-gres-border text-sm text-gres-ink placeholder:text-gres-muted/55 focus:outline-none focus:border-gres-glaze focus-visible:ring-2 focus-visible:ring-gres-glaze/30"
            />
          </div>

          <div>
            <label
              htmlFor="adminPassword"
              className="block text-xs font-medium text-gres-ink mb-1.5"
            >
              Contraseña
            </label>
            <div className="relative">
              <input
                id="adminPassword"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="••••"
                className="w-full pl-3.5 pr-11 py-2.5 rounded-xl bg-gres-bg border border-gres-border text-sm text-gres-ink placeholder:text-gres-muted/55 focus:outline-none focus:border-gres-glaze focus-visible:ring-2 focus-visible:ring-gres-glaze/30"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg text-gres-muted hover:text-gres-ink flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/40"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="p-3 rounded-xl bg-gres-heart/10 border border-gres-heart/30 text-xs text-gres-heart font-medium leading-relaxed"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 px-5 rounded-full bg-gres-glaze text-gres-bg font-medium text-sm hover:bg-gres-glazeDark transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            Entrar al panel
          </button>
        </form>
      </div>
    </section>
  );
}
