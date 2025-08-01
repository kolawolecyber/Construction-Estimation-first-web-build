// Toggle forms between concrete and mortar
document.querySelectorAll('input[name="estimationType"]').forEach(radio => {
    radio.addEventListener('change', function () {
        if (this.value === 'concrete') {
            document.getElementById('concreteForm').style.display = 'block';
            document.getElementById('mortarForm').style.display = 'none';
        } else if (this.value === 'mortar') {
            document.getElementById('concreteForm').style.display = 'none';
            document.getElementById('mortarForm').style.display = 'block';
        }
    });
});
const density = Number(1440);
const bagOfCement = Number( 50);
const volumeOfSixTireTipper = Number(5);
const volumeOfFourTireTipper = Number(2.5);
const volumeOfOnecmCubeConcrete = Number(1.54);

// Concrete calculation
function calculateConcrete() {
    const length = parseFloat(document.getElementById('concreteLength').value) || 0;
    const breadth = parseFloat(document.getElementById('concreteBreadth').value) || 0;
    const thickness = parseFloat(document.getElementById('concreteThickness').value) || 0;
    const cementRatio = parseFloat(document.getElementById('concreteCementRatio').value) || 0;
    const sandRatio = parseFloat(document.getElementById('concreteSandRatio').value) || 0;
    const aggregateRatio = parseFloat(document.getElementById('concreteAggregateRatio').value) || 0;

   /**  if (cementRatio && sandRatio && aggregateRatio) {
        const volume = length * breadth * thickness;
        const totalRatio = cementRatio + sandRatio + aggregateRatio;
        const cement = (volume * cementRatio) / totalRatio;
        const sand = (volume * sandRatio) / totalRatio;
        const aggregate = (volume * aggregateRatio) / totalRatio; 
        
          } else {
        alert("Please enter valid ratio values for Cement, Sand, and Aggregate.");
    }**/

let volume = length*breadth*thickness;
let cementRCalculate = (volumeOfOnecmCubeConcrete/(cementRatio+sandRatio+aggregateRatio)) * cementRatio;
let sandRCalculate = (volumeOfOnecmCubeConcrete/(cementRatio+sandRatio+aggregateRatio)) * sandRatio;
let aggregateRCalculate = (volumeOfOnecmCubeConcrete/(cementRatio+sandRatio+aggregateRatio)) * aggregateRatio;
let cementMass = cementRCalculate *density;
let mainKgForOnecmCube= cementMass/bagOfCement;
mainKgForOnecmCube = Math.ceil(mainKgForOnecmCube);
let totalCementKg = mainKgForOnecmCube*volume;

let totalSandVolume= volume *sandRCalculate;
let for6TireSand = totalSandVolume/volumeOfSixTireTipper;
let for4TireSand = totalSandVolume/volumeOfFourTireTipper;


let totalAggregateVolume= volume *aggregateRCalculate;
let for6TireAggregate = totalSandVolume/volumeOfSixTireTipper;
let for4TireAggregate = totalSandVolume/volumeOfFourTireTipper;


        document.getElementById('concreteResult').innerHTML = `<div>
            Cement: ${totalCementKg.toFixed(2)} bags </br>
<p></p>
            Sand: ${totalSandVolume.toFixed(2)} m³ </br>
            Volume of Four Tire Tipper for Sand: ${for4TireSand.toFixed(2)} trip/trips</br>
            Volume of Six Tire Tipper for Sand: ${for6TireSand.toFixed(2)} trip/trips</br>
            <p></p>
            Aggregate: ${totalAggregateVolume.toFixed(2)} m³ </br>
             Volume of Four Tire Tipper for Aggregate: ${for4TireAggregate.toFixed(2)} trip/trips</br>
            Volume of Six Tire Tipper for Aggregate: ${for6TireAggregate.toFixed(2)} trip/trips</br>
            
      </div>  `;
  
}

// Mortar calculation
function calculateMortar() {
    const length = parseFloat(document.getElementById('mortarLength').value) || 0;
    const breadth = parseFloat(document.getElementById('mortarBreadth').value) || 0;
    const thickness = parseFloat(document.getElementById('mortarThickness').value) || 0;
    const cementRatio = parseFloat(document.getElementById('mortarCementRatio').value) || 0;
    const sandRatio = parseFloat(document.getElementById('mortarSandRatio').value) || 0;

   /**  if (cementRatio && sandRatio) {
        const volume = length * breadth * thickness;
        const totalRatio = cementRatio + sandRatio;
        const cement = (volume * cementRatio) / totalRatio;
        const sand = (volume * sandRatio) / totalRatio;

        document.getElementById('mortarResult').innerText = `
            Volume: ${volume.toFixed(2)} m³,
            Cement: ${cement.toFixed(2)} m³,
            Sand: ${sand.toFixed(2)} m³.
        `;
    } else {
        alert("Please enter valid ratio values for Cement and Sand.");
    }

*/
let volume = length*breadth*thickness;
let cementRCalculate = (volumeOfOnecmCubeConcrete/(cementRatio+sandRatio)) * cementRatio;
let sandRCalculate = (volumeOfOnecmCubeConcrete/(cementRatio+sandRatio)) * sandRatio;
let cementMass = cementRCalculate *density;
let mainKgForOnecmCube= cementMass/bagOfCement;
mainKgForOnecmCube = Math.ceil(mainKgForOnecmCube);
let totalCementKg = mainKgForOnecmCube*volume;

let totalSandVolume= volume *sandRCalculate;
let for6TireSand = totalSandVolume/volumeOfSixTireTipper;
let for4TireSand = totalSandVolume/volumeOfFourTireTipper;




        document.getElementById('concreteResult').innerHTML = `
            Cement: ${totalCementKg.toFixed(2)} kg</br>
<p></p>
            Sand: ${totalSandVolume.toFixed(2)} m³ </br>
            Volume of Four Tire Tipper for Sand: ${for4TireSand.toFixed(2)} trip/trips</br>
            Volume of Six Tire Tipper for Sand: ${for6TireSand.toFixed(2)} trip/trips</br>
            
            
        `;
}