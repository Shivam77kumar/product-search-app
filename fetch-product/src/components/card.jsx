function Card({title,id,image,price}){


    return(
        
        <div key={id} className=" h-50 w-50 flex flex-col-5 justify-center items-center gap-1.5 m-5 transition duration-300 ease-in-out hover:scale-105 shadow-md hover:shadow-xl rounded-3xl">
             
             <div className="bg-gray-100 rounded-3xl h-fit w-50">

           <img className="h-40 w-40 " src={image} alt={title} />

               <div className="flex flex-row justify-between ">


            <h3 className="text-wrap p-1">{title}</h3>

            <span className="text-red-500 ">${price}</span>

               </div>
             </div>

        </div>


    )
}

export default Card