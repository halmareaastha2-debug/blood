import { useState, useEffect } from "react";
import { db } from "../../firebase";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";

function AdminRequests(){

  const [requests,setRequests] = useState([]);

  const fetchRequests = async () => {

    const querySnapshot = await getDocs(collection(db,"requests"));

    const list = querySnapshot.docs.map(doc => ({
      id:doc.id,
      ...doc.data()
    }));

    setRequests(list);
  };

  useEffect(()=>{
    fetchRequests();
  },[]);

  const approveRequest = async (id) => {

    await updateDoc(doc(db,"requests",id),{
      status:"approved"
    });

    fetchRequests();
  };

  const rejectRequest = async (id) => {

    await updateDoc(doc(db,"requests",id),{
      status:"rejected"
    });

    fetchRequests();
  };

  return(

    <div>

      <h1>Blood Requests</h1>

      {requests.map((r)=>(
        <div key={r.id}>

          <p>{r.name}</p>
          <p>{r.blood}</p>
          <p>Status: {r.status}</p>

          <button onClick={()=>approveRequest(r.id)}>
            Approve
          </button>

          <button onClick={()=>rejectRequest(r.id)}>
            Reject
          </button>

        </div>
      ))}

    </div>

  );

}

export default AdminRequests;