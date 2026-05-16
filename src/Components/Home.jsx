import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addtoPastes, updatetoPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import { Copy, PlusCircle } from "lucide-react";

const Home = () => {
    const [title,setTitle]=useState('');
    const [value, setValue]=useState('');
    const [searchParams,setSearchParams]=useSearchParams();
    const pasteId = searchParams.get("pasteId");
    const dispatch = useDispatch(); //send action to redux
    
    const allpaste = useSelector((state)=>state.paste.pastes); //get data from storage(localstorage)

    useEffect(()=>{
      if(pasteId){
        const paste = allpaste.find((p)=>p._id===pasteId);
        setTitle(paste.title);
        setValue(paste.content)
      }
    },[pasteId])

  function createPaste(){
    const paste = {
        title: title,
        content: value,
        _id: pasteId || Date.now().toString(36),
        createdAt: new Date().toISOString(),
    }
    if(pasteId){ //store krr rhe hai create krne ke baad
        //update
        dispatch(updatetoPastes(paste));
    }
    else{
        //create
        dispatch(addtoPastes(paste));
    }

    //after creation or updation
    setTitle('');
    setValue('');
    setSearchParams({});

  }

  return (
    <div>
        <div className='flex flex-row gap-7 place-content-between'>
            <input className='p-2 rounded-2xl border-2 mt-2 w-[66%] pl-4'
              type = 'text'
              placeholder='enter title here'
              value={title}
              onChange={(e)=>setTitle(e.target.value)}
            />
            <button 
              onClick={createPaste}
              className='p-2 rounded-2xl border-2 mt-2 bg-white text-black hover:bg-gray-100 transition-all'>
               {
                pasteId ? "update my paste" : "create my paste"
               }
            </button>
        </div>
        <div className='mt-4 relative'>

            
            <div
              className={`absolute top-2 right-2 z-10`}
            >
              {/*Copy  button */}
              <button
                className={`flex justify-center items-center transition-all duration-300 ease-in-out group p-2 hover:bg-gray-700 rounded-md`}
                onClick={() => {
                  navigator.clipboard.writeText(value); //this line copies the value(content) that is wtitten inside the textarea part
                  toast.success("Copied to Clipboard", {
                    position: "top-right",
                  });
                }}
              >
                <Copy className="group-hover:text-success-500" size={20}/> 
              </button>
            </div>

            <textarea  className='rounded-2xl mt-4, min-w-[500px] p-4 border-2'
              value={value} 
              placeholder='enter content here'
              onChange={(e)=>setValue(e.target.value)}
              rows={20}
            />
        </div>
    </div>
  )
}

export default Home
