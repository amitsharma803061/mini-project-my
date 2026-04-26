
import { Suspense } from 'react'
import './App.css'
import Banner from './assets/components/Banner'
import HeaderCard from './assets/components/HeaderCard'
import DataLoad from './assets/components/UploadJson/DataLoad'

const loadSalon = () => fetch("/public/json.json")
.then((res) => res.json())


function App() {

  const salonPromise = loadSalon();
  console.log(salonPromise);

  return (
    <>
      <HeaderCard></HeaderCard>
      <Banner></Banner>

      <Suspense fallback={"loading.............."}>
        <DataLoad promise={salonPromise}></DataLoad>
      </Suspense>
     
    </>
  )
}

export default App
