import React, { useEffect } from 'react'
import { X, Mail } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react'
import { updateRecord, addRecord } from '../Slices/RecordSlice'

const RecordModel = ({ isOpen, onClose, currentRecord }) => {

  const dispatch = useDispatch();
   
  const [formData, setFormData] = useState({
    name:"",
    email:"",
    phone:"",
    position:"",
  });

  useEffect(() => {
    if(currentRecord) {
      setFormData({
        name: currentRecord.name,
        email: currentRecord.email,
        phone: currentRecord.phone,
        position: currentRecord.position
      })
    } else {
      setFormData({
        name:"",    
        email:"",
        phone:"",
        position:"",
      })
    } 
  }, [currentRecord])

  const handleSubmit = () => {
    if(!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.position.trim()) {
      alert("Please fill in all required fields.");
      return;
    }
      if(currentRecord) { 
        dispatch(updateRecord({ id: currentRecord.id, data: formData }));
  } else {
    dispatch(addRecord(formData));
  }
   
    onClose();
  }; 

  if(!isOpen) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-md">

          {/* /* Header */ }

          <div className="flex justify-between items-center border-b border-gray-200 p-6">
            <h2 className="text-2xl font-bold text-gray-800">
                Register New Record
            </h2>
            <button className="text-gray-400 hover:text-gray-600 transition-all">
              <X size={24} />
            </button>
          </div>
         
         
           {/* Form Fields */}
           <div className="p-6 space-y-4">

            {/* Name Field */}

             <div>
               <label className="block text-sm font-semibold text-gray-700 mb-2">Name <span className="text-red-500">*</span></label>
               <input 
               type="text"
               value={formData.name}
               onChange= {(e) => 
                setFormData({ ...formData, name: e.target.value })}
               placeholder="Enter full name" 
               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>     
             </div>

              {/* Email */}
              <div>
               <label className="block text-sm font-semibold text-gray-700 mb-2">Email <span className="text-red-500">*</span></label>
               <div className="relative">
                 <input 
                 type="email" 
                  value={formData.email}
               onChange= {(e) => 
                setFormData({ ...formData, email: e.target.value })}
                 placeholder="Enter email address" 
                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>     
                 <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500" size={18}/>
               </div>
             </div>

              {/* Phone */}
                <div>
               <label className="block text-sm font-semibold text-gray-700 mb-2">Phone <span className="text-red-500">*</span></label>
               <input 
               type="tel" 
                value={formData.phone}
               onChange= {(e) => 
                setFormData({ ...formData, phone: e.target.value })}
               placeholder="Enter phone number" 
               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>     
             </div>

              {/* Position */}
              <div>
               <label className="block text-sm font-semibold text-gray-700 mb-2">Position <span className="text-red-500">*</span></label>
               <input 
               type="text" 
               value={formData.position}
               onChange= {(e) => 
                setFormData({ ...formData, position: e.target.value })}
               placeholder="Enter position" 
               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>     
             </div>
           </div>

         {/* Footer Buttons */}
         <div className="flex gap-3 p-6 border-t border-gray-200">
            <button className="flex-1 px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium" onClick={onClose}>
              Cancel
            </button>
            <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium" onClick={handleSubmit}>
              {currentRecord ? "Update" : "Register"}
            </button>
          </div>
        </div>
    </div>
  )
}

export default RecordModel;
