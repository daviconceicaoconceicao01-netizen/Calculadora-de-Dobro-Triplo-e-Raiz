function verificar() {
    let res = document.getElementById('res');
    let n = document.getElementById('txtn1').value;


    if (n === '') {
        alert('Por favor digite um numero');

    } else {
        n = Number(n);


        let dobro = n * 2;
        let triplo = n * 3;
        let raiz = Math.sqrt(n).toFixed(2);

        res.style.color = '#333'
        res.innerHTML = `
O dobro de ${n} é <strong> ${dobro} </strong><br>
O triplo de ${n} é <strong> ${triplo} </strong><br>
A raiz de ${n} é <strong> ${raiz} </strong>`;

    }
}