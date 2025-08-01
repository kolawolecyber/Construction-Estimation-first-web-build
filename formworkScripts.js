// Switch forms based on toggle selection
document.addEventListener("DOMContentLoaded", function () {
    const formworkRadios = document.querySelectorAll('input[name="formworkToggle"]');
    const columnForm = document.getElementById("columnForm");
    const beamForm = document.getElementById("beamForm");
    const slabForm = document.getElementById("slabForm");

    formworkRadios.forEach((radio) => {
        radio.addEventListener("change", function () {
            columnForm.style.display = radio.value === "column" ? "block" : "none";
            beamForm.style.display = radio.value === "beam" ? "block" : "none";
            slabForm.style.display = radio.value === "slab" ? "block" : "none";
        });
    });
});

// Calculation functions
function calculateColumnFormwork() {
    // Add your calculation logic
    const length = parseFloat(document.getElementById('columnWidth').value) || 0;
    const breadth = parseFloat(document.getElementById('columnBreadth').value) || 0;
    const height = parseFloat(document.getElementById('columnHeight').value) || 0;
    let NL = (length *1000)/200;
    let NB = (breadth *1000)/200;
    let NH = (height *1000)/3000;
    NL = Math.ceil(NL);
    NH = Math.round(NH);
    NB = Math.ceil(NB);

    let NLT = (NL * NH) *2;
   
    let NBT=(NB * NH) * 2;
let finalCompute = NLT + NBT;
    let percent = 0.2 * finalCompute;
let display = finalCompute + percent;
// for brazing 
let brazeHeightN = height/0.45;
let brazePerimeter = 2*(length + breadth + 0.05);
let braze = brazeHeightN * brazePerimeter;

    document.getElementById("columnResult").textContent = "Calculated result";
}

function calculateBeamFormwork() {
    // Add your calculation logic
    const length = parseFloat(document.getElementById('beamWidth').value) || 0;
    const breadth = parseFloat(document.getElementById('beamBreadth').value) || 0;
    const height = parseFloat(document.getElementById('beamHeight').value) || 0;
    let NL = (length *1000)/300;
    let NB = (breadth *1000)/200;
    let NH = (height *1000)/200;
    NL = Math.round(NL);
    NH = Math.ceil(NH);
    NB = Math.ceil(NB);

    let NHT = (NH * NL) *2;
   
    let NBT=(NB * NL) * 2;
let finalCompute = NLT + NBT;
    let percent = 0.2 * finalCompute;
let display = finalCompute + percent;
    document.getElementById("beamResult").textContent = "Calculated result";
}

function calculateSlabFormwork() {
    const materialType = document.getElementById("materialType").value;
    const length = parseFloat(document.getElementById('slabWidth').value) || 0;
    const breadth = parseFloat(document.getElementById('slabBreadth').value) || 0;
    const height = parseFloat(document.getElementById('slabHeight').value) || 0;
    let lengthSForm, breadthSForm, totalPlankform, slabPercent, displaySWork, slabFBrazing, slabBrazePercent,
    totalSlabFinalBrazing, verticalStanding, horizontalStanding, totalSTanding, addPercentStanding, fiinalTotalStanding;
    document.getElementById("plankResults").style.display =
        materialType === "plank" ? "block" : "none";
    document.getElementById("gypsumResults").style.display =
        materialType === "gypsum" ? "block" : "none";
if (materialType==="plank"){
lengthSForm = (length * 1000)/3000;
breadthSForm =(breadth*1000)/200;
totalPlankform= lengthSForm * breadthSForm;

slabPercent= 0.2 * totalPlankform;
displaySWork = totalPlankform + slabPercent;
// for brazing 2 x 3 plank
slabFBrazing = (length/ 600) * breadth;
slabBrazePercent = 0.2 * slabFBrazing;
totalSlabFinalBrazing = slabFBrazing + slabBrazePercent;
//for standing Plank or Bamboo
verticalStanding = length/600;
horizontalStanding = breadth/600;
totalSTanding = verticalStanding * horizontalStanding;
addPercentStanding = 0.2 * totalSTanding;
fiinalTotalStanding = totalSTanding + addPercentStanding;

}
else if (materialType==="gypsum"){
    lengthSForm = (length * 1000)/2400;
    breadthSForm =(breadth*1000)/1200;
    totalPlankform= lengthSForm * breadthSForm;
    
    slabPercent= 0.2 * totalPlankform;
    displaySWork = totalPlankform + slabPercent;
    // for brazing 2 x 3 plank
    slabFBrazing = (length/ 600) * breadth;
    slabBrazePercent = 0.2 * slabFBrazing;
    totalSlabFinalBrazing = slabFBrazing + slabBrazePercent;
    //for standing Plank or Bamboo
    verticalStanding = length/600;
    horizontalStanding = breadth/600;
    totalSTanding = verticalStanding * horizontalStanding;
    addPercentStanding = 0.2 * totalSTanding;
    fiinalTotalStanding = totalSTanding + addPercentStanding;
    
}
    // Add your calculation logic for both material types
}
