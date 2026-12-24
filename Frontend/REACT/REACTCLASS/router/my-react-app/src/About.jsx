// const About = () => {
//     return(
//         <>
//         <h1>This is About Page</h1>
//         </>
//     )
// }

// export default About ;


import { Link } from "react-router-dom";

function About() {

    return (
        <div>
            <h1>About Page</h1>

            <Link to="/">Go to Home</Link>
        </div>
    );
}

export default About;