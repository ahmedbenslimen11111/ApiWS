import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"


const Profil =()=>{
    const{id}= useParams()
     
    const [user, setUsers]= useState({})
    const [loading, setLoading] = useState(true)


    useEffect(()=>{
        axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then((ress)=>setUsers(ress.data))
        .then(()=>setLoading(false))
        .catch((err)=> console.error(err));
        
    },[])

    return(
        <div>
            {
                loading ? <h1>Mazel</h1>:
                <>   
                <h1>{user.name}</h1>
                <h3>{user.address.street}</h3>
                </>
            }
         


        </div>
    )
}
export default Profil