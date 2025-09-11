import foto1 from '../assets/invierno.jpg'
import foto2 from '../assets/primavera.jpg'
import foto3 from '../assets/verano.jpg'
import foto4 from '../assets/otono.jpg'
import Rate from './rate'
import Modal from './modal'
import { useState } from "react";

function Galeria() {

    const [imagenes, setImagenes] = useState([ //
        { id: 1, src: foto1, rate: 0 },
        { id: 2, src: foto2, rate: 0 },
        { id: 3, src: foto3, rate: 0 },
        { id: 4, src: foto4, rate: 0 },
    ]);

    const ordenaImagenes = (index, rate) => {
        const imagenesOrdenadas = [...imagenes] // aca combino con imagenes una nueva funcion
        imagenesOrdenadas[index].rate = rate //en el index cambio el rate
        imagenesOrdenadas.sort((a, b) => b.rate - a.rate) //esto te lo ordena por comparacion
        setImagenes(imagenesOrdenadas) //actualizo mi setImagenes
    }

    return (
        <>

            <div className="galeria">
                {imagenes.map((img, i) => <div className="scoreCard" key={img.id}> <img src={img.src} alt="imagen" className="fotos" /> <Rate avisaCambio={ordenaImagenes} index={i} /> </div>)}
            </div>

            <div className = "BUTTON">
                <button className="boton"> PROMEDIO </button>
            </div>
            <Modal modal = {modal} setModal = {setModal}>

            </Modal>
        </>
    )
}

export default Galeria