import React from 'react'
import useFetch from './useFetch';
import Header from './Header'
import PhotoCard from './PhotoCard'

const App = () => {
  const response = 'https://api.escuelajs.co/api/v1/products';
  const {data: products,loading,error} = useFetch(response);

  function renderPhotos() {
    if(!products) return null;

    const cards =[];
    for(let i=0; i < products.length;i++){
      const item = products[i];
      cards.push(
        <PhotoCard 
        key={item.id}
        title={item.title}
        image={item.images?.[0]}
        />
      );
    }
    return cards;
  }

  if (loading){
    return <div className='bg-black h-screen text-4xl text-zinc-300 flex justify-center items-center'>Loading...</div>
  }
  if (error){
    return <div className='bg-black h-screen text-4xl text-zinc-300 flex justify-center items-center'>{error}</div>
  }




  return (
    <div className='min-h-screen bg-black text-white p-6'>
      <Header />
      
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mt-8'>
        {renderPhotos()}
      </div>
    </div>
  )
}

export default App
