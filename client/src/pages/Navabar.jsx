import { Button } from '@/components/ui/button';
import axios from 'axios';
import React from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Navabar = () => {
   const navigate=useNavigate();
  const logouthandler=async ()=>{
   
    try{
      const res=await axios.get("http://localhost:8000/api/user/logout");
      if(res.data.success){
       toast.success('Logout successful!');
       navigate('/login');

      }
      else {
        toast.error(res.data.message || 'Logout failed, please try again.')
      }
    }
    catch(err){
      console.log(err)
      toast.error('Something went wrong during logout.');
    }
  }
  return (
    <div className='bg-gray-600'>
      <div className= "flex items-center justify-between p-2">
        <h1 className='font-bold text-lg'>{"SRD"}</h1>
        <Button onClick={logouthandler} >Logout</Button>

      </div>
    </div>
   
  )
}

export default Navabar;