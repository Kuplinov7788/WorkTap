import React from "react";

const ServiceCard = (Props) => {
    console.log(Props);
    
  return (
    <div className="w-[340px] rounded-2xl bg-white shadow-md overflow-hidden">

      <div className="relative">
        <img
          src="/image.jpg" 
          alt="Design workspace"
          className="w-full h-[190px] object-cover"
        />
        <div className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">
          ⭐
        </div>
      </div>


      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">
          {Props.title} 
        </h3>

        <p className="text-green-500 font-bold text-lg mt-1">
          {Props.price} тенге
        </p>


        <div className="flex items-center mt-4 gap-3">
          <img
            src={Props.avatar}  
            alt="Author"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-medium text-gray-900">
              {Props.name} 
            </p>
            <p className="text-xs text-gray-400">
              Выполнено проектов: {Props.projects} 
            </p>
          </div>
        </div>


        <div className="flex mt-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <span
              key={index}
              className={index < 4 ? "text-orange-400" : "text-gray-300"}
            >
              ★
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
