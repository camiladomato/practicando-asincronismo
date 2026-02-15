
const $authors = document.getElementById("fruits");
const fetchingData = async () => {
    try {
        const response =  await fetch("https://www.fruityvice.com/api/fruit/all");
        const data = await response.json();
       console.log(data)

     }catch (error) {
        console.log(error)
    }

}

fetchingData()