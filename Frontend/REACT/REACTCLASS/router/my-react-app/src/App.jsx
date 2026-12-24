// import {
//     BrowserRouter,
//     Routes,
//     Route
// } from "react-router-dom";
// // import Navbar from "./Navbar";
// import Home from "./Home";
// import Login from "./Login";
// import Contact from "./Contact";
// import About from "./About";

// function App() {

//     return (

//         <BrowserRouter>

//             <Routes>

//                 <Route
//                     path="/"
//                     element={<Home />}
//                 />

//                 <Route
//                     path="/login"
//                     element={<Login />}
//                 />

//                 <Route
//                     path="/Contact"
//                     element={<Contact />}
//                 />
//                 <Route
//                     path="/About"
//                     element={<About />}
//                 />
//                 {/* <Route
//                     path="/Navbar"
//                     element={<Navbar />}
//                 /> */}

//             </Routes>

//         </BrowserRouter>

//     );

// }

// export default App;

// // Component      	Responsibility
// // BrowserRouter	  Provides browser-based routing context
// // Routes	          Groups route definitions and selects the matching route
// // Route	          Connects a URL pattern to a component



//static and Dynamic routing combine 
// import {
//     BrowserRouter,
//     Routes,
//     Route
// } from "react-router-dom";

// import Home from "./Home";
// import About from "./About";
// import Contact from "./Contact";
// import User from "./User";

// function App() {

//     return (
//         <BrowserRouter>

//             <Routes>

//                 {/* Static Routes */}
//                 <Route path="/" element={<Home />} />
//                 <Route path="/about" element={<About />} />
//                 <Route path="/contact" element={<Contact />} />

//                 {/* Dynamic Route */}
//                 <Route path="/user/:id" element={<User />} />

//                 {/* 404 Route */}
//                 <Route path="*" element={<h1>Page Not Found</h1>} />

//             </Routes>

//         </BrowserRouter>
//     );
// }

// export default App;




import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home";
import Products from "./Products";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/products" element={<Products />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;