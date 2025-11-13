import { redirect } from 'next/navigation';

const HomeworkPage = () => {
  // Redirect to active assignments by default
  redirect('/dashboard/teacher/homework/active-assignments');
};

export default HomeworkPage;