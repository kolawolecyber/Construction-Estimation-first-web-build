// Toggle forms between beam, slab, and column
document.querySelectorAll('input[name="steelType"]').forEach(radio => {
    radio.addEventListener('change', function () {
        // Show or hide forms based on selected steel type (beam, slab, or column)
        document.getElementById('beamForm').style.display = this.value === 'beam' ? 'block' : 'none';
        document.getElementById('slabForm').style.display = this.value === 'slab' ? 'block' : 'none';
        document.getElementById('columnForm').style.display = this.value === 'column' ? 'block' : 'none';
    });
});
let barInfo = document.getElementById('info');
// Beam calculation
function calculateBeam() {
    const length = parseFloat(document.getElementById('beamLength').value) || 0;
    const breadth = parseFloat(document.getElementById('beamBreadth').value) || 0;
    const thickness = parseFloat(document.getElementById('beamThickness').value) || 0;
    const steelType = parseFloat(document.getElementById('beamSteelType').value) || 0;
    const reinforcement = document.getElementById('beamReinforcement').value;

   
   
    let beamPieces = 0; 
    beamPieces=Number(beamPieces);
    
    if (breadth !=="" ){
        barInfo.style.display = "block";


      let beamDisplay=  `
        <label for="beamBarInfo1"> The Beam piece for this Breadth should be ${beamPieces} bars :</label>
        <input type="text" id="beamBarInfo1" placeholder="${beamPieces} is advisable for stability" >
   `;
        if (breadth>= 0.225 || breadth <= 0.3){
        beamPieces = 2
        barInfo.innerHTML=beamDisplay;
    }
    else if (breadth> 0.300 || breadth <= 0.45) {
        beamPieces = 3;
        barInforinfo.innerHTML= beamDisplay;
    } 
    else if (breadth> 0.450 || breadth <= 0.6){
        beamPieces = 4
        barInfo.innerHTML= beamDisplay;
    }
    else if (breadth > 0.6 || breadth <= 0.75){
        beamPieces = 6
        barInfo.innerHTML= beamDisplay;
    }
    else if (breadth > 0.75) {
        beamPieces = 8
        barInfo.innerHTML= beamDisplay;
    }
    else{
        barInfo.innerHTML= `
        <label> Invalid input!!!, breadth should be atleast thickness of blockwork </label>
    `
    
    }
    }
   
    
    if (thickness !=="" ){
       
        barInfo.style.display = "block";

     let beamDisplay2=   `
                        <label for="beamBarInfo2"> The Beam for this ${thickness}m thickness should be ${beamPieces} bars :</label>
                        <input type="text" id="beamBarInfo2" placeholder="${beamPiecesPieces} is advisable for stability" >
                   `;

        if (thickness>= 0.225 || thickness <= 0.300){
            beamPieces = 2
        barInfo.innerHTML= beamDisplay2;
    }
    else if (thickness > 0.300 || thickness <= 0.450) {
        beamPieces = 3;
        barInfo.innerHTML= beamDisplay2;
    } 
    else if (thickness > 0.450 || thickness <= 0.600){
        beamPieces = 4
        barInfo.innerHTML= beamDisplay2
    }
    else if (thickness > 0.600 || thickness <= 0.750){
        beamPieces = 6
        barInfo.innerHTML= beamDisplay2;
    }
    else if (thickness > 0.750) {
        beamPieces = 8
        barInfo.innerHTML= beamDisplay2;
    }
    
    else{
        barInfo.innerHTML= `
        <label> Invalid input, Length should atleast thickness of blockwork </label>
    `
    
    }
    }

    const breadthBar = parseFloat(document.getElementById('beamBarInfo1').value);
    const thicknessBar = parseFloat(document.getElementById('beamBarInfo2').value);

    let totalBeam = (length*0.200) *breadthBar * thicknessBar;
    let TBeamFinal = totalBeam/12;
    
    let NoOfLinks = (length/0.200) + 1;
    linksPerimeter = (2*thickness * breadth)+ 0.1;
    let totalLinkLength = NoOfLinks *linksPerimeter;
    let TLinkFinal = totalLinkLength/12;
    
// Simplified calculation: Length * steel count
      // Simplified calculation: Link length * steel count
    
        // Display the results in the correct format
        document.getElementById('beamResult').innerHTML = `
        <label>Total Column Steel Length: </label> ${totalBeam.toFixed(3)}m <br>    
        <label>Total Steel Length (12m): </label> ${TBeamFinal.toFixed(2)} pieces <br>
            <label>Total Links for the Column: </label> ${totalLinkLength.toFixed(2)}m.
             <label>Total Links for the Column: </label> ${TLinkFinal.toFixed(2)} pieces.
      `;
   
}






// Slab calculation
function calculateSlab() {
    const length = parseFloat(document.getElementById('slabLength').value) || 0;
    const breadth = parseFloat(document.getElementById('slabBreadth').value) || 0;
    const steelCount = parseFloat(document.getElementById('slabSteelCount').value) || 0;
    const linkLength = parseFloat(document.getElementById('slabLinkLength').value) || 0;
    const steelType = parseFloat(document.getElementById('slabSteelType').value) || 0;
    const reinforcementType = parseFloat(document.getElementById('reinforcementType').value);
    
const spacing = 0.15;
spacing= Number(spacing);

if (reinforcementType === "single") {
    let konstant=0;
    konstant = Number(konstant);
    if (length<= 6)
        {
    konstant= 1.5;
        }
        else {
    konstant = 2;
        }
        let FL = (length/spacing) + 1; // Simplified calculation: Length / steel spacing
        let FB = (breadth/spacing) + 1; // Simplified calculation: Breadth / steel spacing
        let FLT = FL *(breadth + konstant); // Simplified calculation: FL x Breadth + 1.5 or 2
        let FBT = FB *(length + konstant); // Simplified calculation: FB x Length + 1.5 or 2
        let total =FLT + FBT; // Simplified calculation: FLT.........
        let percentage = (5/100)* total; // Simplified calculation: 5%
        let final = total + percentage; // Simplified calculation: total + 5%
    let display = final/12;
        const totalSteelLength = length * steelCount; 
        const totalLinks = linkLength * steelCount; // Simplified calculation: Link length * steel count
    
        // Display the results in the correct format
        document.getElementById('slabResult').innerHTML = `
            <label>Total Steel Length: </label> ${final.toFixed(2)} m <br>
             <label>Total Steel Length (12m pieces): </label> ${display.toFixed(2)} m <br>
            <label>In Tonne: </label> ${totalLinks.toFixed(2)} pieces.
        `;
} 
else if (reinforcementType === "double") {
    let FL = (length/spacing) + 1; // Simplified calculation: Length / steel spacing
        let FB = (breadth/spacing) + 1; // Simplified calculation: Breadth / steel spacing
        let FLT = FL *breadth ; // Simplified calculation: FL x Breadth +1.5 or 2
        let FBT = FB *length; // Simplified calculation: FB x Length + 1.5 or 2
        let total =2*(FLT + FBT); // Simplified calculation: FLT.........
        let percentage = (5/100)* total; // Simplified calculation: 5%
        let final = total + percentage; // Simplified calculation: total + 5%
    let display = final/12; // Final Simplified calculation : final/12 which is the length of steel from the manufacturer
    
        // Display the results in the correct format
        document.getElementById('slabResult').innerHTML = `
            <label>Total Steel Length: </label> ${final.toFixed(2)} m <br>
             <label>Total Steel Length (12m pieces): </label> ${display.toFixed(2)} m <br>
            <label>In Tonne: </label> ${totalLinks.toFixed(2)} pieces.
        `;
}


}



// Column calculation
function calculateColumn() {
    const height = parseFloat(document.getElementById('columnHeight').value) || 0;
    const length = parseFloat(document.getElementById('columnLength').value) || 0;
    const breadth = parseFloat(document.getElementById('columnBreadth').value) || 0;
    const steelType = parseFloat(document.getElementById('columnSteelType').value) || 0;

   
let columnPieces = 0;
columnPieces=Number(columnPieces);

if (breadth !=="" ){
  
    barInfo.style.display = "block";

    let columnDisplay1 = `
                    <label for="barInfo1"> The Column piece for this Breadth should be ${columnPieces} bars :</label>
                    <input type="text" id="barInfo1" placeholder="${columnPieces} is advisable for stability" >
               `;
    if (breadth>= 0.225 || breadth <= 0.300){
    columnPieces = 2
    barInfo.innerHTML= columnDisplay1;
}
else if (length > 0.300 || length <= 0.450) {
    columnPieces = 3;
    barInfo.innerHTML= columnDisplay1
} 
else if (breadth> 0.450 || breadth <= 0.600){
    columnPieces = 4
    barInfo.innerHTML= columnDisplay1;
}
else if (breadth > 0.600 || breadth <= 0.750){
    columnPieces = 6
    barInfo.innerHTML= columnDisplay1;
}
else if (breadth > 0.750) {
    columnPieces = 8
    barInfo.innerHTML=columnDisplay1;
}
else{
    barInfo.innerHTML= `
    <label> Invalid input!!!, breadth should be atleast thickness of blockwork </label>
`

}
}
if (length !=="" ){
   
    barInfo.style.display = "block";
    let columnDisplay2=`
                    <label for="barInfo2"> The Column piece for this Length should be ${columnPieces} bars :</label>
                    <input type="text" id="barInfo2" placeholder="${columnPieces} is advisable for stability" >
               `;
    if (length>= 0.225 || length <= 0.300){
    barInfo.innerHTML= columnDisplay2;
}
else if (length > 0.300 || length <= 0.450) {
    columnPieces = 3;
    barInfo.innerHTML= columnDisplay2;
} 
else if (length> 0.450 || length <= 0.600){
    columnPieces = 4
    barInfo.innerHTML= columnDisplay2;
}
else if (length > 0.600 || length <= 0.750){
    columnPieces = 6
    barInfo.innerHTML= columnDisplay2;
}
else if (breadth > 0.750) {
    columnPieces = 8
    barInfo.innerHTML= columnDisplay2;
}

else{
    barInfo.innerHTML= `
    <label> Invalid input, Length should atleast thickness of blockwork </label>
`

}
}
const breadthBar = parseFloat(document.getElementById('barInfo1').value);
const lengthBar = parseFloat(document.getElementById('barInfo2').value);
let totalColumn = (height*0.200) *breadthBar * lengthBar;
let TColumnFinal = totalColumn/12;

let NoOfLinks = (height/0.200) + 1;
linksPerimeter = (2*length * breadth)+ 0.1;
let totalLinkLength = NoOfLinks *linksPerimeter;
let TLinkFinal = totalLinkLength/12;





    const totalSteelLength = length * steelCount; // Simplified calculation: Length * steel count
    const totalLinks = linkLength * steelCount; // Simplified calculation: Link length * steel count

    // Display the results in the correct format
    document.getElementById('columnResult').innerHTML = `
    <label>Total Column Steel Length: </label> ${totalColumn.toFixed(3)}m <br>    
    <label>Total Steel Length (12m): </label> ${TColumnFinal.toFixed(2)} pieces <br>
        <label>Total Links for the Column: </label> ${totalLinkLength.toFixed(2)}m.
         <label>Total Links for the Column: </label> ${TLinkFinal.toFixed(2)} pieces.
    `;
}

// Initialize the first form as visible by default
document.getElementById('beamToggle').click();


