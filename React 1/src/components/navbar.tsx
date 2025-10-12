import { Link } from "react-router-dom";

type styling= {
    className?: string;
}
export default function Navbar({className}: styling){

    const links = [
        {to: "/", label: "Home"},
        {to: "/books", label: "Books"},
        {to: "/login", label: "Login"},
    ]

    return(
        <div>
            <div className={`w-full h-[73px] flex items-center text-xl bg-black shadow-xl/20 text-white ${className}`}>
                <div className="ml-5">
                    {links.map(({to, label}) =>{
                        return( 
                                <button key={to} className="px-3 py-5 transition delay-150 duration-300  ease-in-out  hover:scale-105 hover:bg-white hover:text-black ">
                                    <Link to={to}>{label}</Link>
                                </button>
                        )
                    })}    
                </div>
                
            </div>
        </div>
    )
}