import React from 'react';

const PhotoCard = (props) => {
  return (
    <div className='w-80 h-80 border-2 border-zinc-800 text-white text-2xl flex justify-center items-center flex-col gap-2 bg-black rounded-sm mx-auto'>
      <div className='w-65 h-65 bg-zinc-900 flex items-center justify-center overflow-hidden'>
        <img 
          className='object-cover h-full w-full p-1' 
          src={props.image} 
          alt={props.title} 

          onError={(e) => {
    e.target.onerror = null; // Prevents infinite looping if the fallback fails
    e.target.src = 'https://placehold.co/600x600/333/fff?text=600+x+600'; // Reliable fallback
  }}
          
        />
      </div>
      <div className='w-full px-4 text-center'>
        <span className='text-xs sm:text-sm text-zinc-300 tracking-wide line-clamp-1 block'>
          {props.title}
        </span>
      </div>
    </div>
  );
};

export default PhotoCard;