
import './App.css'
import RecordsTable from './components/RecordsTable'
import { Provider } from 'react-redux'
import store from './store/store'

function App() {
  return (
    <>
      <Provider store={store}>
        <div>
          <RecordsTable />
        </div>
      </Provider>
    </>
  )
}

export default App
