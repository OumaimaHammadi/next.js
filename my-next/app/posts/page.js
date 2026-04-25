import Link from "next/link";
import Todo from "../components/todo";

export default async function PostsPage(){

    const response = await fetch(
        'https://jsonplaceholder.typicode.com/todos/1'


        )
    const todo = await response.json()

    return(
        <div className="posts-div"> 
        <h1>Hello from Posts </h1>
          <h2>userId:{todo.userId}</h2>



       <div>
            <Todo/>

        </div>
        </div>

       



    )
   

}