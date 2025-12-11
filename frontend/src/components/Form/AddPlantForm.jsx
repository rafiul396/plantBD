import { useForm } from "react-hook-form"
import { imgUploader } from '../../pages/utils'
import useAuth from "../../hooks/useAuth";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

const AddPlantForm = () => {
  // Get user from Auth
  const { user } = useAuth();

  // Post Data Using Tanstack query
  const { mutateAsync } = useMutation({
    mutationFn: async (payLoader) => {
      return await axios.post(`${import.meta.env.VITE_API_KEY}/plants`, payLoader)
    },
    onSuccess: data => {
      toast.success('Yea huu!!!')
    }
  })

  // Use react hook form
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset
  } = useForm();

  const handlePlant = async (data) => {
    console.log(data)
    const { plant_name, plant_category, plant_description, plant_price, plant_quantity, plant_image } = data



    const plantImg = plant_image[0]

    
    try{
      const plantImgURL = await imgUploader(plantImg);

    const plantsInfos = {
      plant_name,
      plant_category,
      plant_description,
      plant_price: Number(plant_price),
      plant_quantity: Number(plant_quantity),
      plant_image: plantImgURL,
      seller: {
        name: user?.displayName,
        email: user?.email,
        image: user?.photoURL
      }
    }

    await mutateAsync(plantsInfos)
    reset()

    }catch(err){
      console.log(err);
      
    }
  }

  return (
    <div className='w-full min-h-[calc(100vh-40px)] flex flex-col justify-center items-center text-gray-800 rounded-xl bg-gray-50'>
      <form onSubmit={handleSubmit(handlePlant)}>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-10'>
          <div className='space-y-6'>
            {/* Name */}
            <div className='space-y-1 text-sm'>
              <label htmlFor='name' className='block text-gray-600'>
                Name
              </label>
              <input
                className='w-full px-4 py-3 text-gray-800 border border-lime-300 focus:outline-lime-500 rounded-md bg-white'
                name='name'
                id='name'
                type='text'
                placeholder='Plant Name'
                {...register("plant_name", { required: "Plant name is requried" })}
              />
              {
                errors.plant_name && <p className='text-red-500 text-xs mt-2'>{errors.plant_name.message}</p>
              }
            </div>
            {/* Category */}
            <div className='space-y-1 text-sm'>
              <label htmlFor='category' className='block text-gray-600 '>
                Category
              </label>
              <select
                {...register("plant_category", { required: "Select your category" })}
                className='w-full px-4 py-3 border-lime-300 focus:outline-lime-500 rounded-md bg-white'

              >
                <option value='Indoor'>Indoor</option>
                <option value='Outdoor'>Outdoor</option>
                <option value='Succulent'>Succulent</option>
                <option value='Flowering'>Flowering</option>
              </select>
              {
                errors.plant_category && <p className='text-red-500 text-xs mt-2'>{errors.plant_category.message}</p>
              }
            </div>
            {/* Description */}
            <div className='space-y-1 text-sm'>
              <label htmlFor='description' className='block text-gray-600'>
                Description
              </label>

              <textarea
                id='description'
                placeholder='Write plant description here...'
                className='block rounded-md focus:lime-300 w-full h-32 px-4 py-3 text-gray-800  border border-lime-300 bg-white focus:outline-lime-500 '
                name='description'
                {...register("plant_description", { required: "Give some descrition" })}
              ></textarea>
              {
                errors.plant_description && <p className='text-red-500 text-xs mt-2'>{errors.plant_description.message}</p>
              }
            </div>
          </div>
          <div className='space-y-6 flex flex-col'>
            {/* Price & Quantity */}
            <div className='flex justify-between gap-2'>
              {/* Price */}
              <div className='space-y-1 text-sm'>
                <label htmlFor='price' className='block text-gray-600 '>
                  Price
                </label>
                <input
                  className='w-full px-4 py-3 text-gray-800 border border-lime-300 focus:outline-lime-500 rounded-md bg-white'
                  name='price'
                  id='price'
                  type='number'
                  placeholder='Price per unit'
                  {...register("plant_price", { required: "Without price we can't go ahead" })}
                />
                {
                  errors.plant_price && <p className='text-red-500 text-xs mt-2'>{errors.plant_price.message}</p>
                }
              </div>

              {/* Quantity */}
              <div className='space-y-1 text-sm'>
                <label htmlFor='quantity' className='block text-gray-600'>
                  Quantity
                </label>
                <input
                  className='w-full px-4 py-3 text-gray-800 border border-lime-300 focus:outline-lime-500 rounded-md bg-white'
                  name='quantity'
                  id='quantity'
                  type='number'
                  placeholder='Available quantity'
                  {...register("plant_quantity", {
                    required: "Please, mention your stock quantity", min: {
                      value: 1,
                      message: "Quantity must be at least 1"
                    }
                  })}
                />
                {
                  errors.plant_quantity && <p className='text-red-500 text-xs mt-2'>{errors.plant_quantity.message}</p>
                }
              </div>
            </div>
            {/* Image */}
            <div className=' p-4  w-full  m-auto rounded-lg grow'>
              <div className='file_upload px-5 py-3 relative border-4 border-dotted border-gray-300 rounded-lg'>
                <div className='flex flex-col w-max mx-auto text-center'>
                  <label>
                    <input
                      className='text-sm cursor-pointer w-36 hidden'
                      type='file'
                      name='image'
                      id='image'
                      accept='image/*'
                      hidden
                      {...register("plant_image")}
                    />
                    <div className='bg-lime-500 text-white border border-gray-300 rounded font-semibold cursor-pointer p-1 px-3 hover:bg-lime-500'>
                      Upload
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type='submit'
              className='w-full cursor-pointer p-3 mt-5 text-center font-medium text-white transition duration-200 rounded shadow-md bg-lime-500 '
            >
              Save & Continue
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default AddPlantForm
