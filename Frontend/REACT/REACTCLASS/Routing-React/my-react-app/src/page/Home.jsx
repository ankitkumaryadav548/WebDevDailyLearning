import {Link} from "react-router-dom"
const Home = () => {
    return(
        <>
        <h1>This is Home Page</h1>
        
        {/* navigation between application views
        using Link  */}

        <Link to="/">Home</Link>
        <Link to="/About">About</Link> 
        <Link to="/Login">Login</Link>
        </>

    )
}
export default Home ; 