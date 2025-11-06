import React, {useState} from 'react'

const App = () => {

  const [formData, setFormData] = useState({name : '', email : '', password : ''});
  const [erorrs, setErorrs] = useState([]); 

  //Set input data 
  const formInputs = (e) => {
    e.preventDefault();

    const name = e.target.name;
    const value = e.target.value;

    setFormData({...formData, [name]: value});
    setErorrs({...erorrs, [name] : ""}); 

    // e.target.value = '';
  };

  //Validate Fields
  const ValidateForm = () => {

    let newErrors = {};

    if (!formData.name.trim()) {
        newErrors.name = 'Name is Required!';

    } else if (!formData.email.trim()) {
        newErrors.email = 'Email is Required!';

    } else if (formData.password.length < 6) {
        newErrors.password =  'Atleast 6 Digit Password is Required!';

    } else { newErrors =  {}};

    setErorrs(newErrors);
    return newErrors;
  };

  const SubmitFrom = (e) => {
    e.preventDefault();

    // Checking Erorr
    const validateError = ValidateForm(); 

    if ( Object.keys(validateError).length === 0) { 
      alert("Form Submitted!")
      setFormData({name : '', email : '', password : ''});

    } else {
      console.log('User Data :',formData, 'Error :', validateError);

    };
  };

  return (
    <div>
    <h1>Basic Form Validation</h1>

    <form onSubmit={SubmitFrom}>
      <div>
        <label >Name : </label>
        <input onChange={formInputs} value={formData.name} name="name" type="text" placeholder='Enter Your Name'/>

        {erorrs.name && <span style={{ color: "red" }}>{erorrs.name}</span>}
      </div> <br />

      <div>
        <label >Email : </label>
        <input onChange={formInputs} value={formData.email}  type="email" name="email" placeholder='www.xyz@.com'/> 
         {erorrs.email && <span style={{ color: "red" }}>{erorrs.email}</span>}
      </div> <br />

      <div>
        <label >Password : </label>
        <input onChange={formInputs} value={formData.password}  name="password" type="number" placeholder='Password'/>

         {erorrs.password && <span style={{ color: "red" }}>{erorrs.password}</span>}
      </div> <br /> 

      <button type='submit'>Submit</button> 
    </form>        

    </div>
  )
}

export default App;