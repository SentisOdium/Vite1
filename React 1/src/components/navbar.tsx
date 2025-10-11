import '../styles/navbar.css';

export default function Navbar(){

    const links = [
        {href: "/", label: "dashboard"},
        {href: "/books", label: "Books"},
        {href: "/login", label: "login"},
    ]
    return(
        <div>
            <div className="navOuter">
                {links.map(({href, label}) =>{
                    return(
                        <button key={href} className='links'>
                            <a href={href} className='aTag'>{label}</a>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}