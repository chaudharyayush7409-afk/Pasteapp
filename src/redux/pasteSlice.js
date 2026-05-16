import { createSlice} from "@reduxjs/toolkit";
import toast from 'react-hot-toast'

const initialState = {
    pastes:localStorage.getItem("pastes") //this line localstorage mai se data nikal rhi hai
     ? JSON.parse(localStorage.getItem    //ternary operator (?) => check kr rha hai value mili ya nii => agar mili hai to JSON.parse => string ko array ya object mai convert kr dega => because localstorage mai sbb kuch string mai hi store hota hai
     ("pastes"))
     : []  //agar value (null) aayi mtlb value nii mili to => empty array ded deta hai
}

export const pasteSlice = createSlice({
    name : 'paste',
    initialState,
    reducers :{
        addtoPastes: (state,action) => {
            const paste = action.payload; //paste create hoke action mai aa rha hai => uss paste ko nikal liya action mai se
            state.pastes.push(paste);
            localStorage.setItem("pastes",
                JSON.stringify(state.pastes)); //local storeage mai store kr diya value ko [key ,value] pair mai always
            toast("paste created successfully")
        },
        updatetoPastes: (state,action) => {
            const paste=action.payload;
            const index = state.pastes.findIndex((item)=>item._id===paste._id);

            if(index >= 0){
                state.pastes[index]=paste; //old item replace by updated item
                localStorage.setItem("pastes",JSON.stringify(state.pastes));
                toast.success("paste updated");
            }
        },
        resetalltoPastes: (state,action) => {
            state.pastes= [];
            localStorage.removeItem("pastes");
        },
        removefromPastes: (state,action) => {
            const pasteId = action.payload
            const index = state.pastes.findIndex((item)=>item._id===pasteId);
            if(index>=0){
                state.pastes.splice(index,1);
                localStorage.setItem("pastes",JSON.stringify(state.pastes));
                toast.success("paste deleted");
            }
        }
    }
})

export const {addtoPastes,updatetoPastes,resetalltoPastes, removefromPastes} = pasteSlice.actions
export default pasteSlice.reducer