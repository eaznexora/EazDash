import { redirect } from 'next/navigation';

export default function Home() {
  // Gracefully enforce SaaS entry mapping all root traffic instantly to the secure login boundary
  redirect('/login');
}
