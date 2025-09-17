

//============= Update Card Content ===============
// - When "Update Card" is clicked, update the name, title, and bio with input values
// - Use textContent or innerText for safe text updates
// - Clear input fields after updating
// - Handle empty inputs gracefully

document.getElementById('update-card').addEventListener('click', () => {
    const nameInput = document.getElementById('name-input');
    const titleInput = document.getElementById('title-input');
    const bioInput = document.getElementById('bio-input');

    const nameElement = document.getElementById('profile-name')
    const titleElement = document.getElementById('profile-title')
    const bioElement = document.getElementById('profile-bio')

    const nameValue = nameInput.value.trim()
    const titleValue = titleInput.value.trim()
    const bioValue = bioInput.value.trim()

    if (nameValue){ 
        nameElement.textContent = nameValue //if nameValue is truthy (a non empty string) >> then update the card's name to that value
    }
    if (titleValue){
        titleElement.textContent = titleValue
    }
    if (bioValue){
        bioElement.textContent = bioValue
    }

    nameInput.value = '';
    titleInput.value = '';
    bioInput.value = '';
})



//============= Theme Toggle ================
// - Toggle between light and dark themes when "Toggle Theme" is clicked
// - Use CSS classes or direct style manipulation
// - Update background color, text color, and border color

document.getElementById('toggle-theme').addEventListener('click', () =>{
    const profileCard = document.querySelector('#profile-card')
    profileCard.classList.toggle('theme-dark')
})


//=============== Update Counter ==============
// - Add a counter showing how many times the card has been updated
// - Display the counter below the bio
// - Only show the counter after the first update
let updateCounter = 0;
const updateCard = document.querySelector('#update-card')
updateCard.addEventListener('click', () => {
    updateCounter++
    let hiddenCounter = document.getElementById('update-counter')
    if (!hiddenCounter){
        hiddenCounter = document.createElement('p')
        hiddenCounter.id = "update-counter"
        hiddenCounter.classList.add('hidden')
        document.getElementById('profile-card').appendChild(hiddenCounter)
    }
    hiddenCounter.textContent = `Updated ${updateCounter} times`
    if (updateCounter === 1) hiddenCounter.classList.remove('hidden')
})

