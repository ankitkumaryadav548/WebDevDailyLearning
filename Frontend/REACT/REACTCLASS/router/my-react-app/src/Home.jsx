
import { Link } from "react-router-dom";

function Home() {
    return (
        <div>
            <h1>Home Page</h1>

            {/* navigation between application views */}


            <Link to="/login">Login</Link>
            <br />

            <Link to="/Contact">Contact</Link>
            <br />

            <Link to="/About">About</Link>
            
        </div>
    );
}

export default Home;

// import { Link } from "react-router-dom";

// function Home() {

//     return (
//         <div>
//             <h1>Home Page</h1>

//             <nav>
//                 <Link to="/">Home</Link> |
//                 <Link to="/about">About</Link> |
//                 <Link to="/contact">Contact</Link>
//             </nav>

//             <h2>All Users</h2>

//             <Link to="/user/101">Ankit</Link>
//             <br />

//             <Link to="/user/102">Rahul</Link>
//             <br />

//             <Link to="/user/103">Aman</Link>
//         </div>
//     );
// }

// export default Home;



// import { Link } from "react-router-dom";

// function Home() {
//     return (
//         <div>
//             <h1>Home Page</h1>

//             <Link to="/products?category=mobile&page=1">
//                 Mobile Products
//             </Link>

//             <br />

//             <Link to="/products?category=laptop&page=2">
//                 Laptop Products
//             </Link>
//         </div>
//     );
// }

// export default Home;