import { redirect } from 'next/navigation';
import { AdminLoginForm } from '../../components/AdminLoginForm';
import { isAdmin } from '../../lib/auth';

export default async function LoginPage() {
  if (await isAdmin()) redirect('/admin');

  return <AdminLoginForm />;
}
