import { useContext, useEffect } from "react";
import { BioContext } from ".";

export default function Home() {

  const {myname , myage, car, updateBio} = useContext(BioContext);
  const mycar = "Supra";

  useEffect(()=> {
    if(car !== mycar){
      updateBio({ car: mycar})
    }
  }, [car, updateBio])
 
  return (
    <div>
      <h1>My name is {myname} & my age is {myage}</h1>
      <p>My car is: {car || "Not set yet"}</p>
    </div>
  );
}
