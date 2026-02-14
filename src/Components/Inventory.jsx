import React from "react";
import BarChart from "../assets/BarChart.png"
const Inventory = () => {
  // const max = 1000;

  // const inventory = [
  //   { name: "Personal care & Hygiene", inStock: 400, low: 30, out: 20 },
  //   { name: "Grocery & Kitchen", inStock: 800, low: 70, out: 40 },
  //   { name: "Baby & Kids", inStock: 300, low: 20, out: 10 },
  //   { name: "Household Essentials", inStock: 500, low: 50, out: 20 },
  //   { name: "Health & Wellness", inStock: 200, low: 10, out: 5 },
  //   { name: "Home & Living", inStock: 250, low: 15, out: 8 },
  //   { name: "Electronics & Accessories", inStock: 350, low: 20, out: 12 },
  //   { name: "Office & School", inStock: 150, low: 10, out: 5 },
  //   { name: "Seasonal & Holiday", inStock: 100, low: 5, out: 3 },
  //   { name: "Pet Care", inStock: 200, low: 12, out: 6 },
  // ];

  return (
    <div className="bg-white rounded-xl p-5  w-full lg:w-[505px] overflow-hidden">

      {/* Title */}
      <div className="mb-3">
        <h2 className="font-semibold text-sm  inline-block pb-1">
          INVENTORY LEVELS
        </h2>
      </div>
   <img src={BarChart} alt="" />
      {/* Legend */}
      {/* <div className="flex justify-center gap-4 mb-4 text-xs">
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 bg-green-500"></span> In Stock
        </div>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 bg-orange-500"></span> Low Stock
        </div>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 bg-red-500"></span> Out of Stock
        </div>
      </div> */}

      {/* Chart */}
      {/* <div className="relative"> */}

        {/* Grid Lines */}
        {/* <div className="absolute left-[170px] right-0 top-0 bottom-5 flex justify-between pointer-events-none">
          {[0, 200, 400, 600, 800, 1000].map((_, i) => (
            <div key={i} className="w-[1px] bg-gray-300 h-full"></div>
          ))}
        </div> */}

        {/* Rows */}
        {/* <div className="space-y-2 relative text-xs">
          {inventory.map((item, index) => (
            <div key={index} className="flex items-center gap-3"> */}

              {/* Label */}
              {/* <p className="w-[160px] text-gray-700 text-right truncate">
                {item.name} */}
              {/* </p> */}

              {/* Bars */}
              {/* <div className="flex w-full h-4 overflow-hidden">

                <div
                  className="bg-green-500 flex items-center justify-end pr-1 text-white text-[10px]"
                  style={{ width: `${(item.inStock / max) * 100}%` }}
                >
                  {item.inStock}
                </div>

                <div
                  className="bg-orange-500"
                  style={{ width: `${(item.low / max) * 100}%` }}
                ></div>

                <div
                  className="bg-red-500"
                  style={{ width: `${(item.out / max) * 100}%` }}
                ></div>

              </div> */}

            {/* </div>
          ))}
        </div> */}

        {/* Bottom Scale */}
        {/* <div className="flex ml-[170px] justify-between text-[10px] text-gray-600 mt-3">
          {[0, 200, 400, 600, 800, 1000].map((num, i) => (
            <span key={i}>{num}</span>
          ))}
        </div> */}

      </div>
    
  );
};

export default Inventory;
