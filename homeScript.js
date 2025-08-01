// Toggle sidebar visibility on click of the hamburger icon
const hamburgerMenu = document.getElementById('hamburgerMenu');
const sidebar = document.getElementById('sidebar');
const findDesignerToggle = document.getElementById('findDesignerToggle');
const findDesignerDropdown = document.getElementById('findDesignerDropdown');
const steelEstimationToggle = document.getElementById('steelEstimationToggle');
const steelEstimationDropdown = document.getElementById('steelEstimationDropdown');


// Toggle sidebar visibility

hamburgerMenu.addEventListener('click', function () {
    sidebar.classList.toggle('open');  // Toggle the 'open' class on the sidebar
});


findDesignerToggle.addEventListener("click", (e) => {
    e.preventDefault(); // Prevent default link action
    const isVisible = findDesignerDropdown.style.display === "block";
    findDesignerDropdown.style.display = isVisible ? "none" : "block";
});

// Close dropdown if clicked outside
document.addEventListener("click", (e) => {
    if (!findDesignerToggle.contains(e.target) && !findDesignerDropdown.contains(e.target)) {
        findDesignerDropdown.style.display = "none";
    }
});

// Toggle dropdown for "Steel Estimation"
steelEstimationToggle.addEventListener('click', function(event) {
    event.preventDefault(); // Prevent default action (page reload)
    if (steelEstimationDropdown.style.display === 'block') {
        steelEstimationDropdown.style.display = 'none'; // Hide dropdown
    } else {
        steelEstimationDropdown.style.display = 'block'; // Show dropdown
    }
});
