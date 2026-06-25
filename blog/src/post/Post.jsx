import './Post.css'

export default function Post() {
  return (
    <div className='post'>
      <img src="" alt="" className="postImg" />
      <div className="postInfo">
        <div className="postCats">
            <span className="postCat">Events</span>
            <span className="postCat">Events</span>
        </div>
        <span className="postTitle">Lorem ipsum dolor sit</span>
        <hr />
        <span className="postDate">5/10/25</span>
      </div>
    </div>
  )
}
