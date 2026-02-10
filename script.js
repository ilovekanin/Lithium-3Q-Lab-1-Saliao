const e = 2.7183;
const r = 8.4611e-5;

function calculatePopulation() {

    let p0 = document.getElementById("p0").value;
    let t = document.getElementById("time").value;

    p0 = Number(p0);
    t = Number(t);

    let exponent = r * t;
    let growth = Math.pow(e, exponent);

    let result = p0 * growth;

    document.getElementById("result").innerHTML =
        "Final Population: " + result;
}