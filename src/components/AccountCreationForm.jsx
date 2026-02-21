import './ProgressParent'
import './form.css'
function AccountCreationForm(Props){
    
    
    


    return(
        <div>
            <form onSubmit={Props.handlesubmit} className="form">
    <div className="form-group">
        <label htmlFor="Username" className="form-label">Enter the Username</label>
        <input 
            className="form-input"
            value={Props.username} 
            onChange={Props.Handleusername} 
            id="Username" 
            type="text" 
        />
    </div>

    <div className="form-group">
        <label htmlFor="email" className="form-label">Enter the E-mail</label>
        <input 
            className="form-input"
            value={Props.Email}
            onChange={Props.HandleEmail} 
            id="email" 
            type="email" 
        />
    </div>

    <div className="form-group">
        <label htmlFor="password" className="form-label">Enter the password</label>
        <input 
            className="form-input"
            value={Props.Password} 
            onChange={Props.Handlepassword} 
            id="password" 
            type="password" 
        />
    </div>

    <div className="form-group">
        <label htmlFor="confirmpassword" className="form-label">ConfirmPassword</label>
        <input 
            className="form-input"
            value={Props.Confirmpassword} 
            onChange={Props.Handleconfirmpassword} 
            id="confirmpassword" 
            type="password" 
        />
    </div>

    { Props.ischecked && (
        <p className={Props.ispasswordvalid ? "success-text" : "error-text"}>
            {Props.ispasswordvalid ? "password is matching" : "password is not matching"}
        </p>
    )}

    {Props.Password.length && Props.Confirmpassword.length && Props.Password.length < 8 && (
        <p className="error-text">Please enter password length above 8</p>
    )}

    {Props.Email && !Props.Email.includes('@') && (
        <p className="error-text">enter the valid email</p>
    )}
                
    <button 
        className="form-button"
        disabled={!Props.isformvalidation}
    >
        Submit
    </button>
</form>
           
        </div>
    )
}
export default AccountCreationForm;