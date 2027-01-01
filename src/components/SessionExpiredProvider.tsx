'use client';

import { useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type SyntheticEvent,
} from 'react';

interface SessionExpiredContextValue {
  reportSessionExpired: (action: string) => void;
}

const SessionExpiredContext = createContext<SessionExpiredContextValue | null>(null);

export function useSessionExpired(): SessionExpiredContextValue {
  const context = useContext(SessionExpiredContext);
  if (!context) {
    throw new Error('useSessionExpired debe usarse dentro de SessionExpiredProvider');
  }
  return context;
}

export function SessionExpiredProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const acceptRef = useRef<HTMLButtonElement>(null);
  const [action, setAction] = useState<string | null>(null);

  const reportSessionExpired = useCallback((actionName: string) => {
    setAction(actionName);
  }, []);

  useEffect(() => {
    if (action && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
      acceptRef.current?.focus();
    }
  }, [action]);

  const goToLogin = useCallback(() => {
    dialogRef.current?.close();
    router.push('/login');
  }, [router]);

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    goToLogin();
  };

  const value = useMemo(() => ({ reportSessionExpired }), [reportSessionExpired]);

  return (
    <SessionExpiredContext.Provider value={value}>
      {children}
      <dialog
        ref={dialogRef}
        onCancel={handleCancel}
        aria-labelledby="session-expired-title"
        className="w-[calc(100vw-2rem)] max-w-[24rem] p-0 border border-gres-border bg-gres-bg text-gres-ink rounded-2xl shadow-ceramic [&::backdrop]:bg-gres-ink/40 [&::backdrop]:backdrop-blur-xs"
      >
        {action && (
          <div className="p-6 flex flex-col gap-4">
            <h2 id="session-expired-title" className="font-serif text-xl font-normal text-gres-ink">
              Sesión caducada
            </h2>
            <p className="text-sm text-gres-muted leading-relaxed">
              La acción «{action}» no se puede completar porque tu sesión ha caducado. Vuelve a
              iniciar sesión para continuar.
            </p>
            <button
              ref={acceptRef}
              type="button"
              onClick={goToLogin}
              className="inline-flex items-center justify-center min-h-11 px-6 rounded-full bg-gres-glaze text-gres-bg text-sm font-medium hover:bg-gres-glazeDark transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50"
            >
              Aceptar
            </button>
          </div>
        )}
      </dialog>
    </SessionExpiredContext.Provider>
  );
}
