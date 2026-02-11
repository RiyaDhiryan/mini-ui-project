import LeftContent from "./LeftContent";
import Cards from "./Cards";
function RightContent(props) {
    
    return(
        <div className="flex ml-30 h-screen w-1/2  gap-10 mt-15 overflow-x-auto">
            {props.instructors.map((item,idx)=>{
                return(
                    
                    <Cards img ={item.img} field={item.field} position={item.position} topics={item.topics} color={item.color}/>
                )
            })}
        </div>
    )
}
export default RightContent;