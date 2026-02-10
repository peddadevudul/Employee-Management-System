import { createSlice } from "@reduxjs/toolkit";

const demoRecord = [
    {
        id: 1,
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "123-456-7890",
        position: "Software Engineer",
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane.smith@example.com",
        phone: "987-654-3210",
        position: "Product Manager",
    },
    {
        id: 3,
        name: "Bob Johnson",
        email: "bob.johnson@example.com",
        phone: "555-123-4567",
        position: "Data Analyst",
    },
    {
        id: 4,
        name: "Alice Williams",
        email: "alice.williams@example.com",
        phone: "444-567-8901",
        position: "UX Designer",
    },
    {
        id: 5,
        name: "Alice Johnson",
        email: "alice.johnson@example.com",
        phone: "444-567-8905",
        position: "UX Designer",
    }
]
// load records from localStorage  or use demo data.
const loadRecordsFromStorage = () => {
    try {
        const savedRecords = localStorage.getItem("employeeRecords");
        return savedRecords ? JSON.parse(savedRecords) : demoRecord;

    } catch (error) {
        console.log("error loading records", error);
    }
}


// Function to calculate the next ID based on existing records
const calculateNextId = (records) => {
    if(!records || records.length === 0) return 1;
    return Math.max(...records.map((r) => r.id)) + 1;    
}

const recordSlice = createSlice({
    name: "record",
    initialState: {
        items: loadRecordsFromStorage(),
        searchTerm: "",
        nextItem: calculateNextId(loadRecordsFromStorage()),
    },

    // Reducer to add a new record
    reducers: {
       addRecord: (state, action) => {
           const newRecord = { id: state.nextItem, ...action.payload,}
           state.items.push(newRecord);
           state.nextItem = calculateNextId(state.items);

           localStorage.setItem("employeeRecords", JSON.stringify(state.items));
           state.nextId = calculateNextId(state.items);
         },
        
         // update record
          updateRecord: (state, action) => {
            const { id, data } = action.payload;
            const index = state.items.findIndex((record) => record.id === id);

            if (index !== -1) {
                state.items[index] = { ...state.items[index], ...data };
                localStorage.setItem("employeeRecords", JSON.stringify(state.items));   
          }
         },

          // Delete record
            deleteRecord: (state, action) => {
                state.items = state.items.filter((r) => r.id !== action.payload);
                localStorage.setItem("employeeRecords", JSON.stringify(state.items));
                state.nextId = calculateNextId(state.items);
            },

          // Search record
           setSearchTerm: (state, action) => {
            state.searchTerm = action.payload;
           }, 

           // Reset all records to demo data
           resetAllRecords: (state) => {
            state.items = demoRecord;
            state.nextId = calculateNextId(demoRecord);
            localStorage.setItem("employeeRecords", JSON.stringify(demoRecord));
              } 
    },
});

// Selectors 

 export const selectAllRecords = (state) => state.record.items;
 export const selectSearchTerm = (state) => state.record.searchTerm;

 export const selectFilteredRecords = (state) => {
    const term = state.record.searchTerm.toLowerCase();
    return state.record.items.filter((r) => 
        r.name.toLowerCase().includes(term) || 
        r.email.toLowerCase().includes(term) || 
        r.position.toLowerCase().includes(term)
 );
 }



export const { addRecord, updateRecord, deleteRecord, setSearchTerm, resetAllRecords } = recordSlice.actions;
export default recordSlice.reducer;