alert("Hello");
const TOTAL_STAR = 5
const startContainer = document.getElementById('starContainer')

function renderStar(totalStar){
    startContainer.innerhtml = " "

    for(let i = 0; i < totalStar; i++){
        const star = document.createElement('span')
        star.classList.add('star')
        star.innerHTML = "*"

        startContainer.appendChild(star)

    }
}

renderStar(TOTAL_STAR);