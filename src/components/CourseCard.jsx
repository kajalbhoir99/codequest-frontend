import { Link } from 'react-router-dom';
export default function CourseCard({ course }){ return (
  <div className='bg-white rounded-lg shadow p-4'>
    <img src='/assets/course-placeholder.jpg' alt='' className='w-full h-40 object-cover rounded mb-3' />
    <h3 className='text-lg font-semibold'>{course.title}</h3>
    <p className='text-sm text-gray-600'>{course.description?.slice(0,120)}...</p>
    <div className='mt-3 flex justify-between items-center'>
      <span className='text-indigo-600 font-semibold'>₹{course.price || 0}</span>
      <Link to={'/course/' + course._id} className='bg-indigo-600 text-white px-3 py-1 rounded'>Open</Link>
    </div>
  </div>
) }
