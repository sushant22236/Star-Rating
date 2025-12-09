
const TOTAL_STAR = 5
const startContainer = document.getElementById('starContainer')

function renderStar(totalStar){
    startContainer.innerhtml = " "

    for(let i = 0; i < totalStar; i++){
        const star = document.createElement('span')
        star.classList.add('star')
        star.innerHTML = "*"
        star.addEventListener('mouseover', () => highlightStar(i + 1))
        startContainer.appendChild(star)

    }
}

renderStar(TOTAL_STAR);

function highlightStar(rating){
    const stars = document.querySelectorAll('.star')
    stars.forEach((star, index) => {
        if(index < rating){
            star.classList.add("filled")
        }else{
            star.classList.remove("filled")
        }
    })
}