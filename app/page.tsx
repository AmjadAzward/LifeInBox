import { redirect } from 'next/navigation';
import SampleInbox from './sample-inbox';

export default function Home() {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    redirect('/login');
  }
  return <SampleInbox />;
}
