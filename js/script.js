

const counter = document.querySelectorAll('.counter');

const arr = Array.from(counter);

arr.map((item)=>{
    let count = 0;
    function shahin(){
        count++
        item.innerHTML = count;
        if(item.dataset.number == count){
            clearInterval(stopShahin, 5000)
        }
    }
    const stopShahin = setInterval(shahin);
})


// password generator ///
const generatePassword = ()=> {
    const inputPassword = document.querySelector('.inputPassword').value

    charSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz01234567890!@#$%^&*()_+"
    console.log(charSet);
    let password = '';
    for(i=0; i<inputPassword; i++){
        const randomNumber = Math.round(Math.random() * charSet.length);
        const randomChar = charSet[randomNumber]
        password +=randomChar;

    }
    const random = document.querySelector('.random')
    random.innerHTML = password;
}

// accordion work ///

const accordion = document.querySelectorAll('.accordion');
const arrAcc = Array.from(accordion)
arrAcc.map((item)=>{
     item.addEventListener("click", function() {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
})


// var acc = document.getElementsByClassName("accordion");
// var i;

// for (i = 0; i < acc.length; i++) {
//   acc[i].addEventListener("click", function() {
//     this.classList.toggle("active");
//     var panel = this.nextElementSibling;
//     if (panel.style.display === "block") {
//       panel.style.display = "none";
//     } else {
//       panel.style.display = "block";
//     }
//   });
// }
// </script>

// </body>
