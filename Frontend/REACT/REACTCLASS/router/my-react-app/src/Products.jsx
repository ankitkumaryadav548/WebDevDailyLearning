import { useSearchParams } from "react-router-dom";

function Products() {

    const [searchParams] = useSearchParams();

    const category = searchParams.get("category");
    const page = searchParams.get("page");

    return (
        <div>
            <h1>Product Page</h1>

            <h2>Category: {category}</h2>
            <h2>Page: {page}</h2>
        </div>
    );
}

export default Products;