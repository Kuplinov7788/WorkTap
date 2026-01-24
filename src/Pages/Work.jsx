import React, { useState, useEffect } from 'react'; 
import ServiceCard from '../Components/ServiceCard';

const Work = () => {
  const [services, setServices] = useState([]);


  const fetchServices = async () => {
    try {

      const response = await fetch("http://localhost:3000/projects"); 
      const data = await response.json();
      

      setServices(data); 
      console.log(services);
      
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
   <div className="bg-white">
     <div className="w-[95%] max-w-[100%] mx-auto">
    <div className="header  flex w-[646px] h-[60px] mx-auto relative">
        <input className='w-[646px] h-[60px] mx-auto bg-[#F2F0FE] rounded-3xl  ' placeholder='Какую работу ищете?'  type="text" />
        <button className='btn btn-warning w-[20%] my-[3px] right-[3px]  h-[90%] rounded-3xl absolute '>Найти</button>
    </div>
     <div className="badges mx-auto justify-around my-[30px] flex">
            <div className="badge h-[30px] rounded-3xl px-[20px]  badge-primary">Дизайн</div>
            <div className="badge h-[30px] rounded-3xl px-[20px]  badge-primary">Разработка</div>
            <div className="badge h-[30px] rounded-3xl px-[20px]  badge-primary">Аудио, видео монтаж </div>
            <div className="badge h-[30px] rounded-3xl px-[20px]  badge-primary">Тексты и переводы </div>
            <div className="badge h-[30px] rounded-3xl px-[20px]  badge-primary">SEO и оптимизация</div>
            <div className="badge h-[30px] rounded-3xl px-[20px]  badge-primary">Соцсети и реклама</div>
            <div className="badge h-[30px] rounded-3xl px-[20px]  badge-primary">Бизнес и жизнь</div>
           
        </div>




        <div className="flex py-[50px]  flex-wrap justify-between gap-5 p-10">
      {services.length > 0 ? (
        services.map(service => (
          <ServiceCard
            key={service.id}
            image={service.image}
            title={service.title}
            price={service.price}
            avatar={service.author.avatar}
            name={service.author.name}
            projects={service.author.projects}
            rating={service.rating}
            
          />
        ))
      ) : (
        <p>Loading services...</p>





      )}
      
    </div>


      <button className="btn btn-outline mx-auto my-[50px] ml-[40%] rounded-3xl h-[45px] w-[200px] btn-accent">Загрузить еще</button>
    </div>
   </div>
  );
};

export default Work;