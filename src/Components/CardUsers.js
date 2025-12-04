import { Link } from "react-router-dom"


const CardUsers=({el})=>{
    return(
        <div>
           <Link to= {`/Profil/${el.id}`}><h2>{el.name}</h2></Link>
            <h3>{el.address.geo.lat}</h3>


        </div>
    )
}
export default CardUsers