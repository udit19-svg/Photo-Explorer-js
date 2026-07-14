const accessKey = '3jPEUuhrsV0a-0EBMK-hIKk0kRp65XsLFQvNbvQRQLY';
const searchForm = document.querySelector('form');
const searchInput = document.querySelector('.search-input');
const imagesContainer = document.querySelector('.images-container');
const loadMoreBtn = document.querySelector('.loadMoreBtn');
const imageModal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector(".close-btn");

let page =1;
// Function to fecth image using Unsplash API

const  fetchImages= async (query,pageNo)=>{
    try {
        
    
    if(pageNo === 1){
 imagesContainer.innerHTML = '';
    } 
   
 const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=28&page=${pageNo}&client_id=${accessKey}`;
const response = await fetch(url);
const data = await response.json();
//console.log(data);
if(data.results.length>0){
   
    data.results.forEach(photo =>{
  //creating image div
const imageElement =  document.createElement('div');
imageElement.classList.add('imageDiv');
imageElement.innerHTML = `<img src="${photo.urls.regular}" />`;

 

//creating overlay
const overlayElement = document.createElement('div');
overlayElement.classList.add('overlay');

// Description
const overlayText = document.createElement('h3');
overlayText.innerText = photo.alt_description || "No Description";

// Download Button
const downloadBtn = document.createElement('button');
downloadBtn.classList.add('download-btn');

// preview image
 const previewBtn = document.createElement("button");
previewBtn.classList.add("preview-btn");

previewBtn.innerHTML = `
    <i class="fa-solid fa-eye"></i>
`;
previewBtn.title = "Preview";

previewBtn.addEventListener("click", (e) => {

    e.stopPropagation();

    imageModal.style.display = "flex";
    modalImg.src = photo.urls.full;

}); 

downloadBtn.innerHTML = `
    <i class="fa-solid fa-download"></i>
`;
downloadBtn.title = "Download";

// Download Event
downloadBtn.addEventListener("click", async (e) => {

    // Overlay click ko rokne ke liye
    e.stopPropagation();

    try {

        const response = await fetch(photo.urls.full);
        const blob = await response.blob();

        const blobUrl = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = "unsplash-image.jpg";

        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        URL.revokeObjectURL(blobUrl);

    } catch (error) {
        alert("Download Failed!");
    }

});

// Append Elements
overlayElement.appendChild(overlayText);
overlayElement.appendChild(downloadBtn);
overlayElement.appendChild(previewBtn);

imageElement.appendChild(overlayElement);
imagesContainer.appendChild(imageElement);
})


if(data.total_pages === pageNo){
    loadMoreBtn.style.display = "none";
}
else{
   loadMoreBtn.style.display="block"; 
}
}
else{
    imagesContainer.innerHTML = `<h2>No image found. </h2>`;
     if(loadMoreBtn.style.display === "block"){
      loadMoreBtn.style.display = "none";  
    }

}
} catch (error) {
      
        imagesContainer.innerHTML = `<h2>Failed to fetch images. please try again later. </h2>`;

    }

}

// close btn
closeBtn.addEventListener("click", () => {
    imageModal.style.display = "none";
});

imageModal.addEventListener("click", (e) => {

    if(e.target === imageModal){
        imageModal.style.display = "none";
    }

});

//adding Event Listner to search form
searchForm.addEventListener('submit',(e)=>{
    e.preventDefault();
 const inputText = searchInput.value.trim();
  if(inputText !== ''){
     page =1;
    fetchImages(inputText,page);
  }
  else{
    imagesContainer.innerHTML = `<h2>Please enter a search query. </h2>`;
    if(loadMoreBtn.style.display === "block"){
      loadMoreBtn.style.display = "none";  
    }
  }
})

////adding Event Listner to  load more image

loadMoreBtn.addEventListener('click',()=>{
    fetchImages(searchInput.value.trim(),++page)
});

