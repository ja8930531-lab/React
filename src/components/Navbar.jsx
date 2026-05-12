function Navbar() {
    return (
        <>
            <nav className="fixed top-4 inset-x-0 mx-auto w-[90%] rounded-full p-5 h-[4rem] bg-white/20 backdrop-blur-md shadow-lg flex justify-between items-center">
                <div className="text-2xl font-bold">Logo</div>
                <div className="flex gap-x-6 font-bold">
                    <a>Home</a>
                    <a>About</a>
                    <a>Services</a>
                    <a>Contact</a>
                </div>
                <button className="bg-black text-white rounded-full font-bold py-2 px-3 pb-2">Log In</button>
            </nav>
        </>
    )
}

export default Navbar;