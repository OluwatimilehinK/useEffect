import {useEffect, useState } from "react"

function App() {

  const [users, setUsers] = useState([])
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {

    fetch('https://jsonplaceholder.typicode.com/users')
    .then((res) => res.json())
    .then((data) => setUsers(data))
    .catch((err) => setError(err))
    setIsLoading(false)
  }, [])

  return (
    <main className="my-4 px-6">
      <form className="flex justify-center gap-4" >
      <input type="text" placeholder="search Name" onChange={(e) => {setSearch(e.target.value)}} className="border p-2 w-full "  />
      </form>

    {!isLoading ? <div className="flex flex-wrap gap-4 justify-center my-4 ">
     {users.filter((user)=>{
      return search.toLocaleLowerCase() === "" ? user : user.name.toLocaleLowerCase().includes(search)
     }).map((user)=> (
      <div key={user.id} className="shadow-xl p-3 aspect-ratio">
        <h1 className="">{user.name}</h1>
        <p>{user.username}</p>
        <p>{user.email}</p>
        <p>{user.addreess?.street}</p>

      </div>
    ))}
    </div> : 'Loading'}


    </main>
  )
}

export default App
