import './progressbar.css';
import { useState } from "react";

import Progressbar from "./Progressbar";
import AccountCreationForm from './AccountCreationForm';

function ProgressParent() {
    const[username,Setusername] = useState("");
    const[Email,SetEmail] = useState("");
    const[Password,SetPassword] = useState("");
    const[Confirmpassword,SetConfirmpassword] = useState("");
    const[ischecked,setischecked] = useState(false)

    const Handleusername = (event)=> {
        Setusername(event.target.value);
    }
    const HandleEmail = (event) => {
        SetEmail(event.target.value);
    }
    const Handlepassword = (event) => {
        SetPassword(event.target.value);
    }
    const Handleconfirmpassword = (event) => {
        SetConfirmpassword(event.target.value);
        setischecked(true);
        
    }
    const handlesubmit = (event) =>{
        event.preventDefault();
    }
    const ispasswordvalid = Password === Confirmpassword;
    const isformvalidation = username && Email&& Email.includes('@') && Password && Password.length > 8 && Confirmpassword &&  ispasswordvalid; 

    const calcualte = () =>{
        let count = 0;
        if(username){
            count++;
        }
        if(Email&& Email.includes('@')){
            count++;
        }
        if(Password.length > 8){
            count++;
        }
        if(ispasswordvalid&&Confirmpassword.length){
            count++
        }
        return (count / 4) * 100;
    }
    console.log(username, Email, Password.length, ispasswordvalid)
    return (

        <div className="App">

            <h1>Progress Bar</h1>
            <AccountCreationForm 
            username = {username} 
            Email = {Email}
            Password ={Password}
            Confirmpassword = {Confirmpassword}
            Handleusername = {Handleusername}
            Handlepassword = {Handlepassword}
            Handleconfirmpassword = {Handleconfirmpassword}
            handlesubmit = {handlesubmit}
            HandleEmail = {HandleEmail}
            ischecked = {ischecked}
            ispasswordvalid = {ispasswordvalid}
            isformvalidation = {isformvalidation}></AccountCreationForm>

            <Progressbar progress={calcualte()} />

        </div>
    );
}

export default ProgressParent;