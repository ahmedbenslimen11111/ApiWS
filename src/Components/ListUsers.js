import axios from "axios"
import { useEffect, useState } from "react"
import CardUsers from "./CardUsers"

const ListUsers=()=>{

    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)


    useEffect(()=>{
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then((res)=> setUsers(res.data))
        .then(()=> setLoading(false))
        .catch((error)=> console.log("Errr",error.data))

    },[])


    return(
        <div>
            {
               loading ? <h1>Mazel</h1> : users.map((el,i,t)=> <CardUsers el={el}/>)

            }

        </div>
    )
}
export default ListUsers