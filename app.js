function ElaveET(){
let title = document.getElementById('title')
let category = document.getElementById('category')
let price = document.getElementById('price')
let about = document.getElementById('about')
let picture = document.getElementById('picture')

const titleValue = title.value
const categoryValue = category.value
const priceValue = price.value
const aboutValue = about.value
const pictureValue = picture.value

const Mehsuldata = {
    "title" : titleValue ,
    "category" : categoryValue ,
    "price" : priceValue , 
    "about" : aboutValue ,
    "picture" : pictureValue
}

fetch("https://69b848ece69653ffe6a43962.mockapi.io/Mehsul/api/EndProducts" ,{
    method : "POST" ,
    body : JSON.stringify(Mehsuldata) ,
    headers :{
        "Content-type" : "application/json; charset=UTF-8"
    }
})
getData()
}

function getData() {
    let containerMehsul = document.getElementById('containerMehsul');

    fetch('https://69b848ece69653ffe6a43962.mockapi.io/Mehsul/api/EndProducts')
    .then(res => res.json())
    .then(data => {
        containerMehsul.innerHTML = ""; 
        
        data.map(item => {
            containerMehsul.innerHTML += `
                <div class="w-[300px] border border-[#003275] rounded-tl-[30px] overflow-hidden rounded-br-[30px] shadow-[0_0_15px_#16b995] hover:scale-[1.03] duration-300 ease-in-out">
                    <img src="${item.picture}" alt="" class="w-full h-48 object-cover" />
                    <div class="pl-2 pb-9">
                        <p class="text-xl font-[500] uppercase pt-3 text-[#16b995]">${item.title}</p>
                        <p class="text-[#16b995] font-[500]">${item.category}</p>
                        <p class="text-[#16b995] font-[500]">${item.price} AZN</p>
                        <p class="text-[#16b995] font-[500]">${item.about}</p>
                    </div>
                </div>`;
        });
    });
}

getData();
function Products(){
    window.location.href = 'mehsul.htm'

}
//menubar
let overlay = document.getElementById('overlay')
let menubar = document.getElementById('menubar')
function openmenubar(){
    menubar.style.top = '0'
    menubar.style.transition = '1s ease-in-out'

    overlay.classList.add('opacity-70')
    overlay.classList.remove('opacity-0')

   
}
function closemenubar(){
    menubar.style.top = '-100%'
    menubar.style.transition = '1s ease-in-out'

    overlay.classList.remove('opacity-70')
    overlay.classList.add('opacity-0')

}
