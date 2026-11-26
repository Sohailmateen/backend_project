import React, { useState } from 'react'

const Feed = () => {

    const [ posts, setPosts ] = useState([
        {
            _id:'1',
            image:'https://ik.imagekit.io/sohail001/file-name_Yhg5hHjs0.jpg?updatedAt=1795674812757',
            caption:'This is a sample caption for post 1'
        }
    ])

  return (
    <section className='feed-section'>

        {
            posts.length > 0 ? (
                posts.map((post) => (
                    <div key={post._id} className='post-card'>
                        <img src={post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                ))
            ) : (
                <p>No posts available.</p>
            )
        }
        
    </section>
  )
}

export default Feed
