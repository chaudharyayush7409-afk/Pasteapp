
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useSearchParams } from 'react-router-dom';
import { addtoPastes, updatetoPastes } from '../redux/pasteSlice';

const ViewPaste = () => {
  
  const {id} = useParams();

  const allpastes = useSelector((state)=>state.paste.pastes);

  const paste = allpastes.filter((p)=>p._id===id)[0]; //paste array bnke nikal rha hai thats why humne 0 index liya hai 




  return (
     <div>
        <div className='flex flex-row gap-7 place-content-between'>
            <input className='p-2 rounded-2xl border-2 mt-2 w-[66%] pl-4'
              type = 'text'
              placeholder='enter title here'
              value={paste.title}
              disabled
              onChange={(e)=>setTitle(e.target.value)}
            />
            {/* <button 
              onClick={createPaste}
              className='p-2 rounded-2xl border-2 mt-2'>
               {
                pasteId ? "update my paste" : "create my paste"
               }
            </button> */}
        </div>
        <div className='mt-4'>
            <textarea  className='rounded-2xl mt-4, min-w-[500px] p-4 border-2'
              value={paste.content} 
              placeholder='enter content here'
              disabled
              onChange={(e)=>setValue(e.target.value)}
              rows={20}
            />
        </div>
    </div>
  )
}

export default ViewPaste
