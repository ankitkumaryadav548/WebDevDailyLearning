import { useQuery } from "@tanstack/react-query";

async function fetchUsers() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
        throw new Error("Failed to fetch users");
    }

    return response.json();

}

function Users() {

    const {
        data,
        isLoading,
        isError,
        error
    } = useQuery({

        queryKey: ["users"],

        queryFn: fetchUsers

    });

    if (isLoading) {
        return <h2>Loading...</h2>;
    }

    if (isError) {
        return <h2>{error.message}</h2>;
    }

    if (data.length === 0) {
        return <h2>No users found</h2>;
    }

    return (

        <div>

            <h1>Users</h1>

            {data.map((user) => (

                <h3 key={user.id}>
                    {user.name}
                </h3>

            ))}

        </div>

    );

}

export default Users;

