import { useEffect, useState, type MouseEventHandler, type SetStateAction } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

type ProductProps = {
  id: string;
  title: string;
  thumbnail: string;
  description: string;
  price: number;
  rating: number;
  reviews: string[];
  discountPercentage: number;
};

interface Product {
  id: string;
  title: string;
  thumbnail: string;
  description: string;
  price: number;
  rating: number;
  reviews: string[];
  discountPercentage: number;
}

interface Cart{
    products: Product[];
    quantity: number;
}

export default function Productspage() {
    const [cart, setCart] = useState<Cart[]>([]);
    let[data, setData] = useState<Product[]>([]);
    const [filterName, setFilterName] = useState<string>("");
    const [filteredData] = useState([]);

  async function fetchProducts() {
    try {
      const apiResponse = await fetch("https://dummyjson.com/products", {
        method: "GET",
      });
      const response = await apiResponse.json();

      if (response) {
        console.log(response.products);
        setData(response.products);
      }
    } catch (error) {
      console.log(error);
    }
    }
    
    function handleFilter(event: { target: { value: SetStateAction<string>; }; }) {
        
        const myValue = event.target.value;
       
        setFilterName(myValue);
      
      
    }

    function filterData(arr:Product[], query:string) {
        return arr.filter((el:Product) => el.title.toLowerCase().includes(query.toLowerCase()));
  }

  

    data = filterData(data, filterName);


  useEffect(() => {
    fetchProducts();
  }, []);
    function handleAddToCart(id: string) {
        console.log(id);
        return;
    }

  return (
    <div className="grid">
      <div>
        <h1 className="text-3xl text-green-600 text-center font-bold">
          All products
        </h1>
        <div className="p-4">
                  <Input placeholder="Search" onChange={handleFilter} value={filterName} />
        </div>
      </div>
      <div className="grid sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-6 m-6">
        {data && data.length > 0
          ? data.map((p: ProductProps) => (
              <Card key={p.id} className="m-2">
                <CardContent>
                  <CardAction className="bg-red-700 p-1 m-1 text-white float-start rounded b-0">
                    {p.discountPercentage.toFixed(0)}% OFF
                  </CardAction>
                  <img src={p.thumbnail} />
                  <CardTitle>
                    <h1>{p.title}</h1>
                  </CardTitle>
                  <CardDescription className="p-2">
                    <h3 className="font-bold text-green-500 text-lg">
                      R{p.price}
                    </h3>
                    <p>{p.description.substring(0, 100)}...</p>
                    <div className="flex">
                      <p>{"⭐".repeat(p.rating)}</p>
                      <p>({p.reviews.length})</p>
                    </div>
                  </CardDescription>
                  <CardFooter>
                    <Button className="bg-green-700" onClick={()=>handleAddToCart(p.id)}>Add To Cart</Button>
                  </CardFooter>
                </CardContent>
              </Card>
            ))
          : null}
      </div>
    </div>
  );
}
