import AddTask from '@/components/AddTask';
import TasksCard from '@/components/TasksCard';
import { createATask } from '@/lib/actions';
import { getTaks } from '@/lib/tasks';
import { Button } from '@heroui/react';
import Link from 'next/link';

const TasksPage = async () => {
  const tasks = await getTaks();
  
  return (
    <div className='max-w-7xl mx-auto mt-8'>
      <h2 className='text-2xl font-semibold mb-4'>Tasks: {tasks?.length || 0}</h2> 
      <AddTask createATask={createATask} />
      <Link href="/tasks/new" className='text-sm text-gray-500 hover:text-gray-700 ml-4'>
        <Button variant="secondary">Add a new task</Button>
      </Link>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-3 mt-4'>
        {
          tasks.map((task) => <TasksCard key={task.id} task={task} />)
        }
      </div>

    </div>
  );
};

export default TasksPage;