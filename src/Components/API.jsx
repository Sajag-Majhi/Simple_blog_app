import {useState, useEffect} from 'react'

function API()
{
    const [posts, setPosts] = useState([])

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts",{
            method: 'GET'
        })
        .then((response) => response.json())
        .then((data) => {
            setPosts(data)
            console.log(data)
        });
    }, []); //dependency array

    return(
        <article>
            <h1>Get Request (Read)</h1>
            {posts.map((element)=>
                <div key={element.id}>
                    <h3>{element.title}</h3>
                    <p>{element.body}</p>
                </div> 
            )}
        </article>
    )
}

export default API