function LeftContent() {
    return(
        <div className="flex flex-col  p-28 gap-30 content-center   h-screen w-1/4  ml-30 mt-15 ">
            <div className="text-6xl">
            <h1 className="">Watch.</h1>
            <h1>Learn.</h1>
            <h1>Grow.</h1></div>
            <div className="flex ">
                <input className="bg-blue-100 text-black p-4" type="text" placeholder="Find your position" />
                <button className="bg-green-400 p-4 text-white">Go</button>
            </div>
        </div>
    )
}
export default LeftContent;