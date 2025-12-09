
const TOTAL_STAR = 5
const startContainer = document.getElementById('starContainer')
const ratingValue = document.getElementById('ratingValue')

let rating = 0;

function renderStar(totalStar){
    startContainer.innerhtml = " "

    for(let i = 0; i < totalStar; i++){
        const star = document.createElement('span')
        star.classList.add('star')
        star.innerHTML = "*"

        star.addEventListener('mouseover', () => highlightStar(i + 1))

        star.addEventListener('mouseout', () => highlightStar(rating))

        //select star
        star.addEventListener('click', () =>{
            rating = i + 1;
            ratingValue.innerText = rating;
            highlightStar(rating)
        })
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