import { useState } from 'react';
import './App.css'


function App() {
 const data = {
  id: "t1",
  title: "Designing a small comment system",
  author: "alice",
  content: "What structure do you prefer for nested replies?",
  createdAt: "2025-10-01T10:00:00Z",
  replies: [
    {
      id: "c1",
      author: "bob",
      content: "I like a tree where each comment has a `replies` array.",
      createdAt: "2025-10-01T10:05:00Z",
      replies: [
        {
          id: "c1-1",
          author: "carol",
          content: "Same — and we can limit depth on the UI if needed.",
          createdAt: "2025-10-01T10:06:00Z",
          replies: []
        },
        {
          id: "c1-2",
          author: "dan",
          content: "But how do you handle editing history?",
          createdAt: "2025-10-01T10:08:00Z",
          replies: [
            {
              id: "c1-2-1",
              author: "erin",
              content: "Store versions, or keep `editedAt` + `editHistory`.",
              createdAt: "2025-10-01T10:09:00Z",
              replies: []
            }
          ]
        }
      ]
    },
    {
      id: "c2",
      author: "frank",
      content: "Flat lists with parentId work well for DB queries.",
      createdAt: "2025-10-01T11:00:00Z",
      replies: [
        {
          id: "c2-1",
          author: "grace",
          content: "True — then you reconstruct the tree on the server or client.",
          createdAt: "2025-10-01T11:05:00Z",
          replies: [
            {
              id: "c2-1-1",
              author: "henry",
              content: "Or use a hybrid: store nested until it gets too deep.",
              createdAt: "2025-10-01T11:06:00Z",
              replies: [
                {
                  id: "c2-1-1-1",
                  author: "ivy",
                  content: "Deep replies can be lazy-loaded for performance.",
                  createdAt: "2025-10-01T11:07:00Z",
                  replies: []
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "c3",
      author: "jack",
      content: "Don't forget moderation metadata (flags, score).",
      createdAt: "2025-10-01T12:00:00Z",
      replies: []
    }
  ]
};
function Comment({comment}:{comment:any}){
    const [showComments,setShowComments] = useState(false)

    return(<div style={{border :"1px solid black",
      paddingLeft:"20px"
    }}>
      <p>{comment.content}</p>
      {comment.replies.length > 0 && <button onClick={() =>{
        setShowComments(true)
      }}>show</button>}
      {comment.replies.length > 0 && showComments &&
        comment.replies.map((reply:any) => <Comment comment={reply} />)
      }

    </div >)
  }

  return (
    <>
      <Comment comment={data}/>
    </>
  )
}

export default App
