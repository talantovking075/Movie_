const api = `https://www.omdbapi.com/?s=shrek&apikey=c65fcde9`;

try{
    const getMovie = async (url) => {
        const request = await axios.get(url);
    }
}catch(error){
 throw new Error(error)   
}

function showMowie(mowie){
    
}