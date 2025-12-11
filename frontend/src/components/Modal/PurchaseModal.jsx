import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import useAuth from '../../hooks/useAuth';
import axios from 'axios';

const PurchaseModal = ({ closeModal, isOpen, plant }) => {
  const { user } = useAuth()
  const { _id, plant_name, plant_category, plant_description, plant_price, plant_quantity, plant_image, seller } = plant;
  // Total Price Calculation

  const handlePayment = async () => {
    console.log("hello");
    const paymentInfo = {
      _id,
      plant_name, 
      plant_category, 
      plant_description, 
      plant_price, 
      quantity: 1, 
      plant_image,
      seller,
      customer: {
        name: user?.displayName,
        email: user?.email
      }
    }

    const result = await axios.post(`${import.meta.env.VITE_API_KEY}/create-checkout-session`, paymentInfo)
    window.location.assign(result.data.url)
    
  }

  return (
    <Dialog
      open={isOpen}
      as='div'
      className='relative z-10 focus:outline-none '
      onClose={closeModal}
    >
      <div className='fixed inset-0 z-10 w-screen overflow-y-auto'>
        <div className='flex min-h-full items-center justify-center p-4'>
          <DialogPanel
            transition
            className='w-full max-w-md bg-white p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0 shadow-xl rounded-2xl'
          >
            <DialogTitle
              as='h3'
              className='text-lg font-medium text-center leading-6 text-gray-900'
            >
              Review Info Before Purchase
            </DialogTitle>
            <div className='mt-2'>
              <p className='text-sm text-gray-500'>Plant: {plant_name}</p>
            </div>
            <div className='mt-2'>
              <p className='text-sm text-gray-500'>Category: {plant_category}</p>
            </div>
            <div className='mt-2'>
              <p className='text-sm text-gray-500'>Customer: {user?.displayName}</p>
            </div>

            <div className='mt-2'>
              <p className='text-sm text-gray-500'>Price: $ {plant_price}</p>
            </div>
            <div className='mt-2'>
              <p className='text-sm text-gray-500'>Available Quantity: {plant_quantity}</p>
            </div>
            <div className='flex mt-2 justify-around'>
              <button
                type='button'
                className='cursor-pointer inline-flex justify-center rounded-md border border-transparent bg-green-100 px-4 py-2 text-sm font-medium text-green-900 hover:bg-green-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2'
                onClick={handlePayment}
              >
                Pay
              </button>
              <button
                type='button'
                className='cursor-pointer inline-flex justify-center rounded-md border border-transparent bg-red-100 px-4 py-2 text-sm font-medium text-red-900 hover:bg-red-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2'
                onClick={closeModal}
              >
                Cancel
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  )
}

export default PurchaseModal
