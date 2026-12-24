import { useParams, Link } from "react-router-dom";

function User() {

    const { id } = useParams();

    return (
        <div>
            <h1>User Details</h1>

            <h2>User ID: {id}</h2>

            <Link to="/">Go to Home</Link>
        </div>
    );
}

export default User;

