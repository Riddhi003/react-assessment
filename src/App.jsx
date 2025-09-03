import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import data from './data.js'
import pagedata from './page.js'
import Query from './components/Query.jsx'
import TableComponent from './components/TableComponent.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import detailedPage from './components/detailedPage.jsx'

function App() {
  const [count, setCount] = useState(0)


//   const router = createBrowserRouter(
//   createRoutesFromElements(
//     <Route path="/" element={<TableComponent data={data}/>}>
//       <Route index element={<Home />} />
//       <Route path="login" element={<Login />} />
//     </Route>
//   )
// )

  return (
    <QueryClientProvider client={new QueryClient()}>
    {/* <Button handleClick={handleClick} text="click me">
        <h1>{count}</h1>
    </Button> */}
    {/* <Query /> */}

    <div>
      <h1>PeopleBlox </h1>
      <TableComponent data={data} />
    </div>
    </QueryClientProvider>

  )
}

export default App
