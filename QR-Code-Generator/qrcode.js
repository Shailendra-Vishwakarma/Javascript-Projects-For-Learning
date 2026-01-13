const qrInput=document.getElementById('qr-input')
const qrButton=document.getElementById('qr-generate-btn')
const qrImage=document.getElementById('qr-image')

qrButton.addEventListener('click',()=>{
    const inputValue=qrInput.value;
    if(!inputValue){
    alert("please Enter Something To Generate QR Code !")
    return
}
else{
    //https://goqr.me/api/
    qrImage.src=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${inputValue}`
}
})
