function Navbar(){
    return(
        <div className="flex justify-between items-center p-6 ">
             <h2 className="font-bold text-3xl pl-5">Skillex</h2>
             <div>
                <div className="flex gap-8 font-medium text-gray-700 ">
                    <a href="#">Find Passion</a>
                    <a href="#">Categories</a>
                    <a href="#">Skills</a>
                    <a href="#">Customer</a>
                </div>
               
                </div> 
                <div className="flex gap-8 font-bold  ">
                    <button className="text-gray-700">Login</button>
                    <button className="bg-black text-white pt-2 pb-2 pl-5 pr-5 rounded-4xl">Free Trial</button>
             </div>
        </div>
    )
}
export default Navbar;