import LeftContent from "./LeftContent";
import RightContent from "./RightContent";

function Section(props){
    
return(
    <div className="flex">
        <LeftContent/>
        <RightContent instructors ={props.instructors} />
    </div>
)
}
export default Section;