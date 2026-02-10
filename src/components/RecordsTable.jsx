import { Search, Edit2, Trash2, Plus } from 'lucide-react'
import React from 'react'
import RecordModel from './RecordModel'
import { useDispatch, useSelector } from 'react-redux'
import { selectAllRecords, selectFilteredRecords, selectSearchTerm, setSearchTerm } from '../Slices/RecordSlice'
import { useState } from 'react'

const RecordsTable = () => {
  const dispatch = useDispatch();

  const allRecords = useSelector(selectAllRecords);
  const filteredRecords = useSelector(selectFilteredRecords);
  const searchTerm = useSelector(selectSearchTerm);

  const storedRecords = [...filteredRecords].sort((a, b) => b.id - a.id);

  const [showModel, setShowModel] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);

  const openCreateModel = () => {
    setCurrentRecord(null);
    setShowModel(true);
  };

  const openEditModel = (record) => {
    setCurrentRecord(record);
    setShowModel(true);
  };

  const closeModel = () => {
    setCurrentRecord(null);
    setShowModel(false);
  }

 const deleteRecord = (record) => {
  dispatch(deleteRecord(record.id));
 }
 

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">

        {/*  Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6" >
           <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Employee Management System
           </h1>
           <p className="text-gray-600">Manage employee records efficiently</p> 
        </div>
        <div>

            {/* Seach and add Button */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6 ">
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="flex-1 relative w-full">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"/>
                  <input type='text' value={searchTerm} onChange={(e) => dispatch(setSearchTerm(e.target.value))} placeholder='Search by name, email or position' 
                   className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                </div>
                <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all whitespace-nowrap" onClick={openCreateModel}>
                  <Plus size={20}/>
                  Add New Record
                </button>
              </div>
            </div>


            {/* Employee Table */}
           
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">ID</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Name</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Email</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Number</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Position</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      
                      {/* Condition Rendering */}
                      {storedRecords.length === 0 ? () => (
                        <tr>
                          <td colSpan="6" className="px-6 py-4 text-center text-sm text-gray-500">No records found</td>
                        </tr> 
                      ) : (
                        storedRecords.map((record) => (
                          <tr key={record.id} className="hover:bg-gray-50 transition-all">
                            <td className="px-6 py-2 whitespace-nowrap text-sm text-gray-900">
                              {record.id}
                            </td>
                            <td className="px-6 py-2 whitespace-nowrap text-sm text-gray-900">
                              {record.name}
                            </td>
                            <td className="px-6 py-2 whitespace-nowrap text-sm text-gray-900">
                              {record.email}
                            </td>
                            <td className="px-6 py-2 whitespace-nowrap text-sm text-gray-900">
                              {record.phone}
                            </td>
                            <td className="px-6 py-2 whitespace-nowrap text-sm text-gray-900">
                              {record.position}
                            </td>
                            
                            <td className="px-6 py-2 whitespace-nowrap text-sm text-gray-900">
                              <div className="flex items-center justify-center gap-4">
                               <button className="text-white px-3 py-1.5 bg-blue-600 rounded hover:bg-blue-700 transition-all text-sm font-medium flex items-center gap-2" onClick={() => openEditModel(record)}>
                                <Edit2 size={16}/>
                                  Edit
                                </button>
                               <button className="text-white px-3 py-1.5 bg-red-600 rounded hover:bg-red-700 transition-all text-sm font-medium flex items-center gap-2" onClick={() => deleteRecord(record)}>
                                <Trash2 size={16}/>
                                Delete
                               </button>
                              </div>
                            </td>
                          </tr> 
                        ))
                      )}
                    </tbody>
                  </table>
             

                  {/* Footer Showing filtered vs total records  */}
                  
                  <div className="bg-gray-50 border-t border-gray-200 px-6 py-3">
                    <p className="text-sm text-gray-600 text-center">
                      Showing {storedRecords.length} of {allRecords.length} All Records
                    </p>  
                  </div>
                </div>
              </div>
        </div>
      </div>

       {/* Model View */}
        <RecordModel  
          isOpen={showModel}
          onClose={closeModel}
          currentRecord={currentRecord}
        />
        
    </div>

  )
}

export default RecordsTable;
