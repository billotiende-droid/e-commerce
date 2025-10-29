import React from "react";




function ProductDetail({product,price,discountprice}) {


    return (
       <div className="px-6 py-4 border border-gray-300 rounded-lg shadow-md mb-4 justify-self-end">
  <h1 className="text-lg font-semibold mb-2">{product}</h1>

  {discountprice ? (
    <div className="mb-2">
      <p className="text-gray-500">
        <del>${price}</del>
      </p>
      <p className="text-green-600 font-medium">Now: ${discountprice}</p>
    </div>
  ) : (
    <p className="text-gray-800 mb-2">Price: ${price}</p>
  )}

  <button className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-gray-100">
    Add to Cart
  </button>
</div>


    )

}


export default ProductDetail;