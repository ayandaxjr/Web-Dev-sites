document.querySelectorAll('.story-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('change')//this is what would cause the switch.
        btn.nextElementSibling.classList.toggle('change')
    })
})