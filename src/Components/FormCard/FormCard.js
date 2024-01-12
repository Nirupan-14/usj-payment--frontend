import React, { useState } from 'react';
import { useProgressContext } from '../../ContextProvider/ProgressContext';

const FormCard = () => {
const { setActiveState, getActiveState } = useProgressContext();

  const [formData, setFormData] = useState({
    name: '',
    voucherCode: '',
    identityNumber: '',
    documentType: 'Passport/NIC', // Default value for dropdown
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setIsDropdownOpen(false);
  };

  const handleVerify = () => {
    // Implement verification logic here
    console.log('Verification logic goes here');
  };

  const handleClear = () => {
    setFormData({
      name: '',
      voucherCode: '',
      identityNumber: '',
      documentType: 'Passport/NIC',
    });
  };

  const handleNext = () => {
    // Implement next step logic here
    const activeState = getActiveState();
    if (activeState && activeState.id < 4) {
      setActiveState(activeState.id + 1);
    }
    console.log(formData);
  };

  return (
    <div className='flex  items-center justify-center mt-10 font-Agbalumo'>
      <div className='bg-gray-400 text-black rounded-md bg-clip-padding backdrop-filter backdrop-blur-xl bg-opacity-50  border-2 border-gray-100  shadow-lg p-8 lg:w-[50%]'>
        <h1 className='mb-8 text-xl'>Pay Online</h1>
        <div className='mb-8'>
          <input
            className='w-full px-3 py-2 border rounded'
            type='text'
            id='name'
            name='name'
            placeholder='Name'
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className='lg:flex gap-2'>
          <div className='relative mb-8 lg:w-[25%] bg-white rounded'>
            <div
              className='w-full px-3 py-2 border rounded cursor-pointer text-left  '
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              {formData.documentType}
            </div>
            {isDropdownOpen && (
              <div className='absolute top-12 left-0 right-0 bg-white border rounded shadow-md'>
                <div
                  className='p-2 cursor-pointer'
                  onClick={() =>
                    handleChange({
                      target: { name: 'documentType', value: 'NIC/Passport' },
                    })
                  }
                >
                  NIC/Passport
                </div>
                <div
                  className='p-2 cursor-pointer'
                  onClick={() =>
                    handleChange({
                      target: { name: 'documentType', value: 'nic' },
                    })
                  }
                >
                  NIC
                </div>
                <div
                  className='p-2 cursor-pointer'
                  onClick={() =>
                    handleChange({
                      target: { name: 'documentType', value: 'passport' },
                    })
                  }
                >
                  Passport
                </div>
              </div>
            )}
          </div>
          <div className='flex-grow mb-8'>
            <input
              className='w-full px-3 py-2 border rounded'
              type='text'
              id='identityNumber'
              name='identityNumber'
              placeholder='Identity Number'
              value={formData.identityNumber}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className='mb-8 flex'>
          <input
            className='w-full  px-3 py-2 border rounded-l'
            type='text'
            id='voucherCode'
            name='voucherCode'
            placeholder='Voucher Code'
            value={formData.voucherCode}
            onChange={handleChange}
            required
          />
          <button
            className='bg-purple-500  text-white px-4 py-2 rounded-r'
            onClick={handleVerify}
          >
            Verify
          </button>
        </div>

        <div className='flex justify-between'>
          <button
            className='bg-red-500 text-white px-4 py-2 rounded shadow-lg'
            onClick={handleClear}
          >
            Clear
          </button>
          <button
            className='bg-blue-500 text-white px-4 py-2 rounded shadow-xl'
            onClick={handleNext}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormCard;
