import { Profilepic } from "./educard";

export default function Navbar(){
   return  <div className="navouter">
    <Profilepic/>  
        <div className="navinner">
            
       
            <Navbtn/>
            <Navbtn/>
            <Navbtn/>
            <Navbtn/>
            
        </div>
    </div>;
}
function Navbtn(){
    return (<>
    <button className="navbtn">Navbutton</button></>);
}