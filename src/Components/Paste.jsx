import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removefromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { Calendar, Copy, Eye, PencilLine, Trash2, Share2 } from "lucide-react";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes); //data from redux store  //state=> poora redux store, state.paste=> slice , state.paste.pastes => array hai jiske andar data store hai
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const filterData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handledelete(pasteId) {
    dispatch(removefromPastes(pasteId));
  }

  const handleshare = (paste) => {
    // 1. Create the link we want to share
    const url = `${window.location.origin}/pastes/${paste?._id}`;

    // 2. Check: Can the browser show a "Share Menu"?
    if (navigator.share) {  //kya browser ke paas navigator.share function available hai // kya browser mai webshare api exist krta hai
     
      navigator.share({ 
      title: paste.title,
      url: url,
      })
      .then(() => toast.success("Sent!"))
      .catch(() => toast.error("Share failed"));
    } 
    // 3. If not, just copy the link to the clipboard
    else {
      navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard");
    }
  };

  // Format date to match format
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <div className="w-full max-w-[900px] mx-auto p-5">
      <input
        className="p-2 rounded-2xl min-w-[600px] border-2 mt-5"
        type="search"
        placeholder="search here"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="flex flex-col gap-y-6 mt-10 border border-gray-700 rounded-lg p-5">
        <h1 className="text-4xl font-bold text-white mb-4">All Pastes</h1>
        <hr className="border-gray-700 mb-6" />

        <div className="flex flex-col gap-5 justify-center items-center mt-5">
          {filterData.length > 0 ? (
            filterData.map((paste) => (
              <div
                className="border w-[600px] flex flex-col p-4 rounded-lg"
                key={paste?._id}
              >
                {/* Title and Content */}
                <div className="flex flex-col gap-2">
                  <h2 className="text-3xl font-bold text-white">{paste.title}</h2>
                  <p className="text-gray-400 text-sm line-clamp-3">
                    {paste.content}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-row gap-3">
                  <button className="p-2 border border-gray-700 rounded-md hover:bg-gray-800 transition-all">
                    <Link to={`/?pasteId=${paste?._id}`}>
                      <PencilLine size={20} className="text-white" />
                    </Link>
                  </button>
                  <button
                    className="p-2 border border-gray-700 rounded-md hover:bg-gray-800 transition-all"
                    onClick={() => handledelete(paste?._id)}
                  >
                    <Trash2 size={20} className="text-white" />
                  </button>
                  <button className="p-2 border border-gray-700 rounded-md hover:bg-gray-800 transition-all" onClick={()=>handleshare(paste)}>
                    <Share2 size={20} className="text-white" />
                  </button>
                  <button className="p-2 border border-gray-700 rounded-md hover:bg-gray-800 transition-all">
                    <Link to={`/pastes/${paste?._id}`}>
                      <Eye size={20} className="text-white" />
                    </Link>
                  </button>
                  <button
                    className="p-2 border border-gray-700 rounded-md hover:bg-gray-800 transition-all"
                    onClick={() => {
                      navigator.clipboard.writeText(paste?.content); //paste?.content => optional chaining => agar paste exist karta hai to content dedo ,, agar nhi krta to error mt do simply undefined return krdo
                      toast.success("Copied to clipboard");
                    }}
                  >
                    <Copy size={20} className="text-white" />
                  </button>
                </div>

                {/* Footer: Date and Tag */}
                <div className="flex justify-between items-center mt-2">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Calendar size={18} />
                    <span>{formatDate(paste.createdAt)}</span>
                  </div>
                </div>
              
              </div>
            ))
          ) : (
            <div className="text-2xl text-center w-full text-gray-500">
              No Pastes Found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Paste;
