import React from 'react';
import {useForm} from 'react-hook-form';

const FormHooks = () => {

 const {register, handleSubmit, formState:{error, setError}} = useForm();

 const handleForm = (data) => {
    console.log("Form Submitted...");
    console.log('Form Data : ',data); 
    
    if (!data.name) {
        setError("name", "Name is required");

    } else if (!data.email.includes("@")) {
        setError("email", "Invalid email");

    } else if (!data.password < 6) {
        setError("password", "password must be 8");

    } else { setError() }
 };

  return (
    <div>
    <h1>React Form Hooks </h1>

    <form onSubmit={handleSubmit(handleForm)}>
      <div>
        <label >Name : </label>
        <input 
        {...register('name', 
        {required : "Name is Required"})} 
        name="name" type="text" placeholder='Enter Your Name'/>
        { error.name && <span>Eriror!</span> }
      </div> <br />

      <div>
        <label >Email : </label>
        <input 
        {...register('email', 
        {required : "Email is Required"})} type="email" name="email" placeholder='www.xyz@.com'/> 

        {}
      </div> <br />

      <div>
        <label >Password : </label>
        <input 
        {...register('password', {required : "Password is Required"})} name="password" type="number" placeholder='Password'/>
      </div> <br /> 

      <button type='submit'>Submit</button> 
    </form> 

    </div>
  )
}

export default FormHooks
