'use client';

import { Eye, EyeOff } from 'lucide-react';
import { useActionState, useState } from 'react';
import { login, type LoginState } from '../app/login/actions';

const INITIAL_STATE: LoginState = { ok: true };

export function AdminLoginForm() {
  const [state, formAction, isPending] = useActionState(login, INITIAL_STATE);
  const [showPassword, setShowPassword] = useState(false);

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
            Ingresa tu correo y contraseña para acceder al espacio de gestión de la tienda.
          </p>
        </div>

        <form action={formAction} className="space-y-4" noValidate>
          <div>
            <label htmlFor="adminEmail" className="block text-xs font-medium text-gres-ink mb-1.5">
              Correo electrónico
            </label>
            <input
              id="adminEmail"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="taller@ejemplo.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-gres-bg border border-gres-border text-sm text-gres-ink placeholder:text-gres-muted/55 focus:outline-none focus:border-gres-glaze focus-visible:ring-2 focus-visible:ring-gres-glaze/30"
            />
          </div>

          <div>
            <label htmlFor="adminPassword" className="block text-xs font-medium text-gres-ink mb-1.5">
              Contraseña
            </label>
            <div className="relative">
              <input
                id="adminPassword"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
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

          {!state.ok && (
            <p
              role="alert"
              className="p-3 rounded-xl bg-gres-heart/10 border border-gres-heart/30 text-xs text-gres-heart font-medium leading-relaxed"
            >
              Correo o contraseña incorrectos. Verifica los datos e intenta de nuevo.
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3 px-5 rounded-full bg-gres-glaze text-gres-bg font-medium text-sm hover:bg-gres-glazeDark transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
          >
            {isPending ? 'Entrando…' : 'Entrar al panel'}
          </button>
        </form>
      </div>
    </section>
  );
}
