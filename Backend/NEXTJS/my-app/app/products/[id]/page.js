import next from "next";
import { notFound } from "next/navigation";

// export default async function Product({ params }) {
    const { id } = await params;

    const response = await fetch(`https://dummyjson.com/products/${id}`);

    if (!response.ok) {
        notFound();
    }

    const product = await response.json();

    console.log(product);

    return (
        <div>
            <h1>Product Details</h1>

            <img
                src={product.thumbnail}
                width="300"
                alt={product.title}
            />

            <p>Product Name: {product.title}</p>
            <p>Rating: {product.rating}</p>
            <p>Category: {product.category}</p>
            <p>Price: ${product.price}</p>
        </div>
    );
}


const products=[
    {
        id:10,
        name:"phone",
        price:2594556882
    },
    {
        id:11,
        name:"phone1",
        price:25945566866
    },
    {
        id:100,
        name:"phone2",
        price:259455699
    }
]

export default async function productPage({params}){
    const {id}= await params
    const product = products.find((item=>item.id===parseInt(id)))


    return(
        <div>
            <h1>ProductPage Details</h1>
            <p>Price: {product.price}</p>
            <p>Product Name: {product.name}</p>
            <p>Product ID: {product.id}</p>
            <p>Product Id: {id}</p>
        </div>
    )
}


// slug - routes 
// react -> categories -> routing-nextjs 
// blog/react/nextjs/nextjs-routing 

export default async function PostDetails({ params }) {

  const { id } = await params;

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch post");
  }

  const post = await response.json();

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  );
}

// Q2 Build a route at /products/[productId] that reads the productId parameter and displays a matching product from a small in-file array. Show a “Product not found” message for an invalid ID. (10 Marks)
const products = [
  { id: "1", name: "Wireless Mouse", price: "₹799" },
  { id: "2", name: "Mechanical Keyboard", price: "₹2,499" },
  { id: "3", name: "USB-C Hub", price: "₹1,299" },
];

export default async function ProductPage({ params }) {
  const { productId } = await params;

  const product = products.find((item) => item.id === productId);

  if (!product) {
    return <h1>Product not found</h1>;
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <p>ID: {product.id}</p>
      <p>Price: {product.price}</p>
    </div>
  );
}
 