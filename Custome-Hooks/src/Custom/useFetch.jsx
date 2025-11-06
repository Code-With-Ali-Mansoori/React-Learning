import React, {useEffect, useState} from 'react'

const UseFetch = (url) => {
    const [data, setData] = useState([]);  
    const [erorr, setErorr] = useState(null);
    const [fetches, setFetches] = useState(false);   

    useEffect(() => {
     
    setFetches(false);
    setErorr(null);    

    fetch(url)
        .then(res => res.json()) 

        .then(datas => {
            setData(datas);
            setFetches(true);
            setErorr(null)})

        .catch((err) => {
            console.log('---->', err.message);
            setErorr(err.message);
        })

    }, [url]);       
    
    return {data, fetches, erorr};
}

export default UseFetch;