import { redirect } from 'next/navigation';

export default function ClassPage() {
  // Redirect to upcoming classes by default
  redirect('/dashboard/teacher/class/upcoming-classes');
}
