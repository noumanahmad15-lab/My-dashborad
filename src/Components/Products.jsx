
import axios from "axios";
import React, { useState, useEffect } from "react";

const Products = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const Getdata = async () => {
      try {
        const res = await axios.get(" https://api.escuelajs.co/api/v1/products");
        setData(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    Getdata();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="mt-20 ml-80">
      <div className="grid grid-cols-3 gap-5">
        {data.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded shadow text-[12px] w-52 font-semibold">
            <div className="mb-4">
              <span className="font-bold">Title:</span> {item.title}
            </div>
            <div className="mb-4 text-red-600">
              <span className="font-bold">Description:</span> {item.description}
            </div>
            <div className="mb-4 text-blue-600">
              <span className="font-bold">Price:</span> ${item.price}
            </div>
            <div className="mb-4 text-green-500">
              <span className="font-bold">Slug:</span> {item.slug}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Products;
