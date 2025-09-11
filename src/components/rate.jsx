import { useState } from "react";
import Star from './star'

function Rate({avisaCambio, index}) {


const starRate = [1,2,3,4,5]
const [raeting, setRaiting] = useState(0)

const califica = (star) =>{
    setRaiting(star)

    starRate[index].star = star

    avisaCambio(index, star) //ejecuta la funcion de 
}



    return (
        <>

            <div className="card">
                <div className = "star">
                    {starRate.map((star,i) =>  <Star star={califica} index={i}/>)}
                </div>
            </div>

        </>
    )
}

export default Rate
