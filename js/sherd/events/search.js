const openAndColse = document.querySelector('#open-and-colse')
const searchForm = document.querySelector('.search')

openAndColse.addEventListener('click', function(){
    searchForm.classList.toggle('active')
    openAndColse.classList.toggle('active')
})