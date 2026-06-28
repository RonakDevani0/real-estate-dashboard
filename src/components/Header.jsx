export default function Header() {
    return (
        <header className="h-16 bg-white border-b flex justify-between px-4">
            <div className="flex items-center">
                <img className="w-16" src="src/assets/main.png"></img>
                <div className="h-1/2 w-80 ml-3 px-4 border border-black  rounded-md shadow flex items-center justify-between">
                    <button className="">
                        Sleep
                    </button>
                    <button className=" ">
                        Live
                    </button>
                    <button className="px-4 border rounded-md bg-yellow-300 ">
                        Manage
                    </button>
                </div>
            </div>

            <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-yellow-400"></div>
                <div className="ml-4 font-bold">admin@bud-bud.de</div>
            </div>

        </header>
    );
}