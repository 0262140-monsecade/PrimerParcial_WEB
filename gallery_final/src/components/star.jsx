function Star({raeting,star,i}){
    
<span className = {star <= raeting ? "active" : "inactive"} key ={i} >< a onClick = {() => califica(star)} >{'\u2605'} </a> </span>
}

export default Star;
