import Navbar from "./Section/Navbar";
import LeftContent from "./Section/LeftContent";
import RightContent from "./Section/RightContent";
import Section from "./Section/Section";
function App(){
 const instructors = [
  {
    field: "Writing",
    position: "Mentor",
    img: "https://img.freepik.com/free-photo/happy-businesswoman-with-hand-chin_1262-20885.jpg?semt=ais_wordcount_boost&w=740&q=80",
    topics: 100,
    color: "bg-red-400"
  },
  {
    field: "Business",
    position: "Coach",
    img: "https://img.freepik.com/premium-photo/corporate-portrait-proud-with-business-man-office-start-professional-career-as-intern-company-confident-suit-with-smile-formal-employee-workplace-administration_590464-381909.jpg?semt=ais_user_personalization&w=740&q=80",
    topics: 120,
    color: "bg-yellow-400"
  },
  {
    field: "UI/UX",
    position: "Designer",
    img: "https://plus.unsplash.com/premium_photo-1672691612717-954cdfaaa8c5?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmVzc2lvbmFsJTIwd29tYW58ZW58MHx8MHx8fDA%3D",
    topics: 95,
    color: "bg-green-400"
  },
  {
    field: "Marketing",
    position: "Expert",
    img: "https://img.freepik.com/free-photo/mid-adult-businessman-using-computer-while-working-office_637285-740.jpg?semt=ais_user_personalization&w=740&q=80",
    topics: 130,
    color: "bg-blue-400"
  },
  {
    field: "Web",
    position: "Developer",
    img: "https://media.istockphoto.com/id/1552881556/photo/tablet-designer-and-serious-woman-research-in-business-startup-office-at-night-on-deadline.jpg?s=612x612&w=0&k=20&c=VuJg-jHVopY6qqgYtHgO7PG5Mdk74rbV7cdMxEf8950=",
    topics: 150,
    color: "bg-purple-400"
  },
  {
    field: "Photography",
    position: "Instructor",
    img: "https://img.freepik.com/free-photo/photography-studio-woman-holding-camera_23-2148424393.jpg?semt=ais_user_personalization&w=740&q=80",
    topics: 85,
    color: "bg-pink-400"
  },
  {
    field: "Content",
    position: "Strategist",
    img: "https://plus.unsplash.com/premium_photo-1661508620175-3ae20da61cda?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YnVzaW5lc3MlMjBtYW58ZW58MHx8MHx8fDA%3D",
    topics: 110,
    color: "bg-orange-400"
  },
  {
    field: "Brand",
    position: "Consultant",
    img: "https://wallpapers.com/images/hd/professional-profile-pictures-1080-x-1080-460wjhrkbwdcp1ig.jpg",
    topics: 105,
    color: "bg-teal-400"
  },
  {
    field: "SEO",
    position: "Specialist",
    img: "https://static.vecteezy.com/system/resources/thumbnails/065/736/554/small/confident-professional-woman-smiling-with-arms-crossed-in-a-modern-office-setting-during-daytime-photo.jpeg",
    topics: 90,
    color: "bg-cyan-400"
  },
  {
    field: "Creative",
    position: "Director",
    img: "https://images.pexels.com/photos/3727464/pexels-photo-3727464.jpeg?cs=srgb&dl=pexels-shvetsa-3727464.jpg&fm=jpg",
    topics: 125,
    color: "bg-indigo-400"
  }
];

  return(
    <div className=" h-full w-full">
    <Navbar/>
   <Section  instructors={instructors}/>
    </div>
  )
}
export default App;