const container=document.querySelectorAll('span')
console.log(container);

container.forEach((spanItem)=>{
    spanItem.addEventListener('click',()=>{
        spanItem.classList.toggle("active");
    })
})
