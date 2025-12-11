import { Link, useParams } from 'react-router'

const Card = ({ plant }) => {
  const { plant_name, plant_category, plant_price, plant_quantity, plant_image,  } = plant;
  return (
    <Link
      to={`/plant/${plant._id}`}
      className='col-span-1 cursor-pointer group shadow-xl p-3 rounded-xl'
    >
      <div className='flex flex-col gap-2 w-full'>
        <div
          className='
              aspect-square 
              w-full 
              relative 
              overflow-hidden 
              rounded-xl
            '
        >
          <img
            className='
                object-cover 
                h-full 
                w-full 
                group-hover:scale-110 
                transition
              '
            src={plant_image}
            alt='Plant Image'
          />
          <div
            className='
              absolute
              top-3
              right-3
            '
          ></div>
        </div>
        <div className='font-semibold text-lg'>{plant_name}</div>
        <div className='font-semibold text-lg'>Category: {plant_category}</div>
        <div className='font-semibold text-lg'>Quantity: {plant_quantity}</div>
        <div className='flex flex-row items-center gap-1'>
          <div className='font-semibold'> Price: {plant_price}$</div>
        </div>
      </div>
    </Link>
  )
}

export default Card
