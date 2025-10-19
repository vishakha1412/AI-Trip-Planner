import React from 'react'
import GooglePlacesAutocomplete from 'react-google-places-autocomplete';
import { SelectBudgetOptions, SelectTravelesList } from '../constants/option';

export const CreateTrip = () => {
  const [value, setValue] = React.useState(null);
  return (
    <>
    <div className='bg-gray-100'>
      <div className="flex flex-col  min-h-screen bg-gray-100 sm:px-10 md:px-32 lg:px-56 xl:px-10 px-5 mt-10 py-30 max-w-10/12 mx-auto">
        <h2 className='text-3xl font-bold'>Tell Us Your Travel Preferences</h2>
        <h3 className='flex-start text-[20px]'>Just provide some basic information, and our trip planner will generate a customized itinerary based on your preferences</h3>
        <div> 
          <div>
            <h2 className='text-xl my-3 font-medium'>What is your destination ?</h2>
          <GooglePlacesAutocomplete
        apiKey= 'AIzaSyBtXWQeD_eD5-ZyL_alhbB770AD4gJw_zo'
        selectProps={{
          value,
          onChange: setValue,
          placeholder: 'Search for a place...',
        }}
      />
          </div>
          <div>
            <h2 className='text-xl my-3 font-medium'>What is your Days ?</h2>
            <input type="number" placeholder='Enter your Days' className='w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white'  />
          </div>
          
        </div>
        <div>
          <h2 className='text-xl my-3 font-medium'>What is your budget ?</h2> 
          <div className=' grid xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 gap-4'>

            { SelectBudgetOptions.map((option) => (
              <div key={option.id} className='flex items-center mb-4 p-4 border bg-white border-gray-200 rounded-xl  hover:shadow-lg transition-shadow duration-300 cursor-pointer'>
                <img src={option.image} alt={option.title} className='w-16 h-16 rounded-full mr-4 ' />     
                <div>
                  <h3 className='text-lg font-semibold '>{option.title}</h3>
                  <p className='text-gray-600'>{option.description}</p>
                  <p className='text-gray-500'>Budget: ${option.budget}</p>
                
                   
                </div>
              </div>
            ))}
          </div>
          <div>
            <h2 className='text-xl my-3 font-medium'>Who are you traveling with ?</h2>
            <p className='text-gray-500 mb-2'>Select the option that best describes your travel companions.</p>
            <div className='grid xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 gap-4'>
          
            {
              SelectTravelesList.map((option) =>(
                <div key={option.id} className='flex items-center mb-4 p-4 border bg-white border-gray-200 rounded-lg hover:shadow-lg transition-shadow duration-300 cursor-pointer'>
                <img src={option.image} alt={option.title} className='w-16 h-16 rounded-full mr-4 ' />
                <div>
                  <h3 className='text-lg font-semibold'>{option.title}</h3>
                  <p className='text-gray-600'>{option.description}</p>
                </div>
              </div>

              ))
            }
            </div>
          </div>


        </div>
        <div className='mt-6'>
          <button className='bg-gray-900 text-white px-6 py-2 rounded-md hover:bg-gray-600 transition-colors duration-300'>
            Generate Trip Plan
          </button>
        </div>
      </div>
      </div>
        </>
  )
}
