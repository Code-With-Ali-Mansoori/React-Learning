import React, {useState} from 'react';

const From = () => {

    const [errorr, setErrorr] = useState([]);
    const [formInput, setFormInput] = useState({
        firstName : '',
        lastName : '',
        email : '',
        gender : '',
        resume_file : ''
    });

    //Handeling form Data 
    const handelInput = (e) => {
        e.preventDefault();

        const name = e.target.name;
        const value = e.target.value;

        setFormInput({...formInput, [name] : value});
        setErrorr({}); 
        
        console.log(name, value);
        
    };  

    //Validate Form Fields
    const ValidateForm = () => {
        let arrorMsg = {};

        if ( !formInput.firstName.trim('') ) {
            arrorMsg.firstName = 'First Name is Required!';

        } else if (!formInput.lastName.trim('')) {
            arrorMsg.lastName = 'Last Name is Required!';

        } else if (!formInput.email.trim('')) {
            arrorMsg.email = 'Email is Required!';

        } else if (!formInput.gender.trim('')) {
            arrorMsg.gender = 'Gender is Required!';

        }  else if (!formInput.resume_file) {
            arrorMsg.resume_file = 'Please Pick Document!';

        } else { arrorMsg = {} };

        setErrorr(arrorMsg);
        return errorr;
    };

    // Handel Submit Form 
    const SubmitForm = (e) => {
        e.preventDefault();

        const validate = ValidateForm();

        if ( Object.keys(validate).length === 0) { 
            alert("Form Submitted!")
            setFormInput({firstName : '', lastName : '', email : '', gender : '', resume_file : ''});
            console.log(formInput);
            
        };

    }; 

    return (
    <div>
      <h1 >Resume Job Page</h1>
      <form onSubmit={SubmitForm}>
        <div>
            <label>First Name : </label>
            <input onChange={handelInput} value={formInput.firstName} type="text" name="firstName"/> 
        </div> <br />

        <div>
            <label> Last Name : </label>
            <input onChange={handelInput} type="text" value={formInput.lastName} name="lastName"/> 
        </div> <br />        

        <div>
            <label>Email : </label>
            <input onChange={handelInput} type="email" value={formInput.email} name="email"/> 
        </div> <br />    

        <div>
            <label>
                <input onChange={handelInput} type="radio" name="gender" value='Male'/>  Male 
            </label>

            <label>
                <input onChange={handelInput} type="radio" name="gender" value='Female'/>  Female 
            </label>

        </div><br />

        <div>
            <label>Share Your Resume with us  
            <input onChange={handelInput} type="file" value={formInput.resume_file} name='resume_file'/> </label>
        </div> <br /> 

        <button type='submit' >Submit</button>
      </form>
    </div>
  )
}

export default From
