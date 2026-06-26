import singlePost from '../../components/singlePost/singlePost'
import Sidebar from '../../components/sidebar/Sidebar'
import './Single.css'

export default function Single() {
  return (
    <div className='single'>
      <singlePost/>
      <Sidebar/>
    </div>
  )
}
