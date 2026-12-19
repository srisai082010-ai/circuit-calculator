const voltage = document.getElementById("voltage");
const current = document.getElementById("current");
const resistance = document.getElementById("resistance");
const calculate = document.getElementById("calculate");
const result = document.getElementById("result")

calculate.addEventListener("click", function() {
let v = parseFloat(voltage.value);
let r = parseFloat(resistance.value);
let i = parseFloat(current.value);


if (isNaN(v)) {
    let answer = i * r;
    result.textContent = "Voltage =" + answer + "V";
} else if (isNaN(i)) {
    let answer = v / r;
    result.textContent = "Current =" + answer + "A";
} else if (isNaN(r)) {
    let answer = v / i;
    result.textContent = "Resistance =" + answer + "Ω"
}
})
const r1 = document.getElementById("r1");
const r2 = document.getElementById("r2");
const r3 = document.getElementById("r3");
const seriesCalculate = document.getElementById("seriesCalculate");
const seriesResult = document.getElementById("seriesResult");

seriesCalculate.addEventListener("click", function() {
    let a = parseFloat(r1.value);
    let b = parseFloat(r2.value);
    let c = parseFloat(r3.value);
    
    console.log(a,b,c)
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        seriesResult.textContent = "Please enter all three values. ";
        return;
    }
    
    let answer = a + b + c;
    seriesResult.textContent = "R total = " + answer + "  Ω";
});

const p1 = document.getElementById("p1");
const p2 = document.getElementById("p2");
const p3 = document.getElementById("p3");
const parallelCalculate = document.getElementById("parallelCalculate");
const parallelResult = document.getElementById("parallelResult");

parallelCalculate.addEventListener("click", function() {
    let a = parseFloat(p1.value);
    let b = parseFloat(p2.value);
    let c = parseFloat(p3.value);
    
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        parallelResult.textContent = "Please enter all three values. ";
        return;
    }

    let answer = 1 / (1/a + 1/b + 1/c);
    parallelResult.textContent = "Total Resistance = " + answer .toFixed(2) + "  Ω";
});

const power = document.getElementById("power");
const powerVoltage = document.getElementById("powerVoltage");
const powerCurrent = document.getElementById("powerCurrent");
const powerCalculate = document.getElementById("powerCalculate");
const powerResult = document.getElementById("powerResult");

powerCalculate.addEventListener("click", function(){
    let p = parseFloat(power.value);
    let v = parseFloat(powerVoltage.value);
    let a = parseFloat(powerCurrent.value);

  if (isNaN(p)) {
    let answer = v * a;
    powerResult.textContent = "Power = " + answer + " W";
} else if (isNaN(v)) {
    let answer = p / a;
    powerResult.textContent = "Voltage = " + answer + " V";
} else if (isNaN(a)) {
    let answer = p / v;
powerResult.textContent = "Current = " + answer + " A";
}
});