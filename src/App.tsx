
import './App.css'
import OrganizationsList from './components/organizationsList'
import UsersList from './components/usersList'
import HomePage from './layouts/Home'
import { Route, Routes } from 'react-router-dom'
function App() {
  const Users = () => {
    return(

      <div> USers </div>
    )
  }


  return (
    <Routes>
      <Route path="/" element={<HomePage />} >
       <Route index element={<OrganizationsList />} />
        <Route path="/users" element={<UsersList />} />
      </Route>
       
    </Routes>
  )
}

export default App
