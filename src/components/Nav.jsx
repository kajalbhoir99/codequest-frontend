import { Link } from 'react-router-dom';
export default function Nav(){ return (
  <nav className='bg-white shadow'>
    <div className='container flex justify-between items-center py-4'>
      <Link to='/' className='text-xl font-bold text-indigo-600'>OLP</Link>
      <div className='flex gap-4'>
        <Link to='/courses' className='text-gray-600'>Courses</Link>
        <Link to='/instructor' className='text-gray-600'>Instructor</Link>
        <Link to='/login' className='bg-indigo-600 text-white px-3 py-1 rounded'>Login</Link>
      </div>
    </div>
  </nav>
) }
