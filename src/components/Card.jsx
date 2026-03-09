import React from 'react'


const Card = (propes) => {

  return (
    <div className='w-70 h-100 bg-[#423B20] text-white
     shadow-[0_20px_60px_rgba(0,0,0,0.5)] rounded-3xl overflow-hidden p-2 flex justify-center items-center flex-col gap-1 border border-white/5 hover:-translate-y-1 transition-transform duration-300'>

      {/* Image */}
      <div className='w-full h-3/5 rounded-2xl overflow-hidden relative group'>
        <img className='w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105' src={propes.userimage} alt="" />
        <div className='absolute bottom-0 left-0 right-0 h-12  from-[#3a3418] to-transparent' />
      </div>

      {/* Info */}
      <div className='w-full h-2/5 py-2 px-3 flex flex-col justify-between'>
        <div>
          <h2 className='text-lg font-semibold tracking-tight text-[#f0e8cc]'>{propes.username}<span><i className="ri-shield-check-fill text-green-400 
          drop-shadow-[0_0_6px_rgba(74,222,128,0.6)]"></i></span></h2>
          <p className='text-xs text-white/50 capitalize leading-5 line-clamp-2 font-light'>{propes.userdescription}</p>
        </div>

        <div className='w-full h-px bg-white/10' />

        <div className='flex justify-between items-center gap-2'>
          <div className='flex flex-col items-center'>
            <span className='text-sm font-medium text-[#f0e8cc]'><i className="ri-user-line text-white/40 mr-1"></i>{propes.userfollowers}</span>
            <span className='text-[9px] uppercase tracking-widest text-white/30'>followers</span>
          </div>
          <div className='w-px h-7 bg-white/10' />
          <div className='flex flex-col items-center'>
            <span className='text-sm font-medium text-[#f0e8cc]'><i className="ri-multi-image-line text-white/40 mr-1"></i>{propes.userpost}</span>
            <span className='text-[9px] uppercase tracking-widest text-white/30'>posts</span>
          </div>
          <div className='w-px h-7 bg-white/10' />
          <button className='text-xs font-medium py-2 px-4 rounded-full bg-white/10 border border-white/10 hover:bg-white/20 transition-all duration-200 tracking-wide'>
            follow <i className="ri-add-line text-sm"></i>
          </button>
        </div>
      </div>

    </div>
  )
}

export default Card
