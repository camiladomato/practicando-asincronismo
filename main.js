
const $authors = document.getElementById("authors");
const fetchingData = async () => {
    try {
        const response =  await fetch("https://poetrydb.org/author");
     if(response.ok){
        const data = await response.json();
        data.authors.forEach(author => {
            $authors.innerHTML += `<li>${author}</li>`
        });
        
     }
        
    } catch (error) {
        console.log(error);
    }
}

fetchingData();