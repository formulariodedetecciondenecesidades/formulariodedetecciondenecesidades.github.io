// V6  
//const direccionEnlace="https://script.google.com/macros/s/AKfycbwGftGIEgkoj3eXcFHXFDOuKpWsoQdaivav-wBPdMP3k7CpR_TJyfhwxCv3qmbLvqa2YA/exec"

// V7 

//const direccionEnlace="https://script.google.com/macros/s/AKfycbyrrLXQMsrqpSoPDWpkb4FCWwzxHjsVFTRmGEgajnz53ZTFpJOXEvK6PqGyDOrcJpE4/exec"

//V8 
//
 const direccionEnlace="https://script.google.com/macros/s/AKfycby9jNmixia074z8R6NI03VzvQii_rmHJ7xaoHKQ9X3OwWeYZB94cqkN6cewmbNzqTnq/exec"


let indice= document.getElementById("contenedorForm");
let acceso= document.getElementById("acceso");
 


document
    .getElementById("iniciarSesion")
    .addEventListener("click",async function(){
              try {    
                     let password = document.getElementById("password").value.trim();
                     mostrarEstadoCarga("cargando")               
                     const res = await fetch(direccionEnlace, {
                                                              method: "POST",
                                                               body: JSON.stringify({
                                                                           action: "iniciodeSesion",
                                                                             password:password 
                                                               })
                                  });
                    const json = await res.json();
                    if(json.success){
                           indice.classList.remove("paso");
                           acceso.classList.add("paso");
                           terminarEstadoCarga();
                    }else{
                        alert("contraseña invalida");
                        alert(json.message);
                    }
                    terminarEstadoCarga();

                    }catch{
                        alert(error.message);
                     terminarEstadoCarga();
                    };
    }
        
    );

    let temporizadorToast;

   let temporizadorEspera;
   
function mostrarEstadoGuardado(mensaje) {

    const toast = document.getElementById("estadoGuardado");

    clearTimeout(temporizadorToast);

    toast.textContent = mensaje;

    toast.classList.add("mostrar");

    temporizadorToast = setTimeout(() => {
        toast.classList.remove("mostrar");
    }, 2500);
}

function mostrarEstadoCarga(mensaje) {

    const toast =
        document.getElementById("estadoCarga");

    toast.textContent = mensaje;

    toast.classList.add("mostrar");

    let puntos = 0;

    clearInterval(temporizadorEspera);

    temporizadorEspera =
        setInterval(() => {

            puntos =
                (puntos + 1) % 4;

            toast.textContent =
                mensaje +
                ".".repeat(puntos);

        }, 500);
}

function terminarEstadoCarga(mensaje) {

    const toast = document.getElementById("estadoCarga");

    toast.classList.remove("mostrar");
               
}
