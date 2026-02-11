function Cards(props){
    console.log(props.field);
    
return(
    <div className="overflow-hidden shrink-0 h-full  rounded-4xl relative flex-nowrap">
        <img  className="h-130 w-75 object-cover rounded-4xl"ame  src={props.img} alt="photo" />
        <div className={`absolute top-0 left-0  h-24 w-75  flex justify-around items-center   text-shadow-black font-medium mt-90 ${props.color} rounded-4xl`}>
        <p className={`text-3xl  `}>{props.field} <br/>{props.position}</p>
        <p className="text-3xl  ">{props.topics} <br/>Topics</p>
        </div> 
    </div>
)
}
export default Cards;