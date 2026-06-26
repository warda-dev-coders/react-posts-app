import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [posts, setposts] = useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  const [showAll,setShowAll]=useState(false);
  useEffect(()=>{
    const fetchposts=async()=>{
      try{
      const response=await fetch("https://jsonplaceholder.typicode.com/posts");
      if(!response.ok){
        throw new Error("failed to fetch posts")
      }
      const data=await response.json();
      setposts(data);
    }  catch (err){
      setError(err.message);
    }finally{
      setLoading(false);
    }
  };
  fetchposts();
},[]);
if (loading) return<h2>loading...</h2>
if (error) return<h2>{error}</h2>
const visiblePosts= showAll?posts:posts.slice(0,10);

  return (
    <>
<div className='container'>
  <h1>post App</h1>
  <h3>Total posts:{posts.length}</h3>
  <div className='posts-list'>{visiblePosts.map((post)=>(
    <div className='card ' key={post.id}>
        <h2>{post.title}</h2>
        <hr/>
            <p>{post.body}</p>
          </div>
        ))}
    </div>
   <button onClick={() => setShowAll(!showAll)} className="btn">
        {showAll ? "Show Less" : "Show All"}
      </button>

</div>
    </>
  );
}

export default App
