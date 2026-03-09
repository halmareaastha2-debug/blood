import { db } from "../firebase";
import { collection, getDocs, addDoc } from "firebase/firestore";

export const seedSampleData = async () => {

  // Sample Donors

  const donors = [
    {
      name: "Rohit Sharma",
      blood: "A+",
      phone: "9876543210",
      city: "Pune"
    },
    {
      name: "Priya Verma",
      blood: "B+",
      phone: "9876543211",
      city: "Delhi"
    },
    {
      name: "Amit Singh",
      blood: "O+",
      phone: "9876543212",
      city: "Mumbai"
    },
    {
      name: "Neha Patel",
      blood: "AB+",
      phone: "9876543213",
      city: "Ahmedabad"
    }
  ];

  const requests = [
    {
      name: "City Hospital",
      blood: "A+",
      hospital: "City Hospital",
      phone: "9876543000",
      urgency: "Emergency",
      status: "pending"
    }
  ];

  const stock = [
    { group: "A+", units: 12 },
    { group: "B+", units: 8 },
    { group: "O+", units: 15 },
    { group: "AB+", units: 5 }
  ];

  // Insert donors if empty

  const donorSnap = await getDocs(collection(db,"donors"));

  if(donorSnap.empty){

    for(let donor of donors){
      await addDoc(collection(db,"donors"), donor);
    }

    console.log("Sample donors added");

  }

  // Insert requests if empty

  const requestSnap = await getDocs(collection(db,"requests"));

  if(requestSnap.empty){

    for(let req of requests){
      await addDoc(collection(db,"requests"), req);
    }

  }

  // Insert stock if empty

  const stockSnap = await getDocs(collection(db,"stock"));

  if(stockSnap.empty){

    for(let s of stock){
      await addDoc(collection(db,"stock"), s);
    }

  }

};