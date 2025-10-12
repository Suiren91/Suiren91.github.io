import Product from "./product"

const products=[
    {
        title:"AAA",
        description:"test",
        imageSrc:"./icon.jpg",
    },
    {
        title:"BBB",
        description:"test2",
        imageSrc:"./icon.jpg",
    }
]
export default function Products(){
    return (
        <div className="flex flex-col items-center justify-center mt-10">
            <p className="font-bold text-2xl mb-2">Products</p>
            <div className="flex items-center justify-center">
                {products.map((product)=>(
                    <Product key={product.title}{...product} />
                ))}
            </div>
        </div>
    )
}