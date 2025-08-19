const montante = Number(document.getElementById('montante').value);
const porcentagens = document.querySelectorAll('.pct');
const custom = Number(document.getElementById('custom').value);
const people = Number(document.getElementById('people').value);
const tipAmount = document.getElementById('tipAmount');
const total = document.getElementById('total');

const erroPeople = document.getElementById('erro');



porcentagens.forEach((all, index) => {
    all.addEventListener('click', () => {
      porcentagens.forEach(el => {
        el.classList.remove('ativo');
        document.getElementById('people').style.border = 'none';
        erroPeople.style.visibility = 'hidden';
      });
      all.classList.add('ativo');

      document.getElementById('custom').value = "";
    });

    window.addEventListener('keydown', show);

function show(event) {
  const montante = Number(document.getElementById('montante').value);
  const custom = Number(document.getElementById('custom').value);
  const people = Number(document.getElementById('people').value);
  

  

  const covString = [5, 10, 15, 25, 50];

  switch (event.key) {
    case 'Enter':
      
    if (document.getElementById('custom').classList.contains('ativo')) {
      
      if (people <= 0 || isNaN(people) || !parseInt(people)) {
        //alert("people é igual a zero");

        document.getElementById('people').style.border = '1px solid rgb(184, 45, 24)';
        erroPeople.style.visibility = 'visible';

        
      } else {
        document.getElementById('people').style.border = 'none';
        erroPeople.style.visibility = 'hidden';

        var tip = ((custom / 100) * montante) / people;
        var valorTotal = (montante / people) + tip;
        var Floor = Math.floor(tip * 100) / 100;

        tipAmount.textContent = '$' + Floor.toFixed(2);
        total.textContent = '$' + valorTotal.toFixed(2);
      }


    } else if (all.classList.contains('ativo')) {

      if (people <= 0 || isNaN(people) || !parseInt(people)) {
        //alert("people é igual a zero");
        
        document.getElementById('people').style.border = '1px solid rgb(184, 45, 24)';
        erroPeople.style.visibility = 'visible';
      } else {
        document.getElementById('people').style.border = 'none';
        erroPeople.style.visibility = 'hidden';
        
        var tip = ((covString[index] / 100) * montante) / parseInt(people);
        var valorTotal = (montante / parseInt(people)) + tip;
        var Floor = Math.floor(tip * 100) / 100;
        
        tipAmount.textContent = '$' + Floor.toFixed(2);
        total.textContent = '$' + valorTotal.toFixed(2);


      }

      
    }

    break;
    
    default:
      break;

}
}

});


function reset() {
  location.reload();
}

function limp() {
  document.getElementById('people').style.border = 'none';
  erroPeople.style.visibility = 'hidden';
  
}


  



/*if (people == 0 || people == null || people == undefined || people == Infinity) {
    alert('Erro');
  } else if (people > 0 && montante >= 0.01) {
    alert('Nice');
  }*/