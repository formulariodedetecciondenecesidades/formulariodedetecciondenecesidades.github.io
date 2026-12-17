let columnasExtra = {
    T1: [],
    T1_1: [],
    T2: [],
    T3: [],
    TP: [],
    TC: [],
    T4: [],
    T5: [],
    columnasOriginalesOcultas: {}
};



let correosExtra =[];




let configuracionLista = false;
let guardandoConfiguracion = false;



const tbody  = document.getElementById("tablaBody");
const tbody1 = document.getElementById("tablaBody1_1");
const tbody2 = document.getElementById("tablaBody2");
const tbody3 = document.getElementById("tablaBody3");
const tbodyP = document.getElementById("tablaBodyP");
const tbody4 = document.getElementById("tablaBody4");
const tbodyC = document.getElementById("tablaCotizaciones");
const tbody5 = document.getElementById("tablaBody5");
const tbody7 = document.getElementById("tablaBody7");



function prepararConfiguracionColumnasExtra() {

    document.querySelectorAll(".agregar-columna")
        .forEach(boton => {

            const tabla = boton.dataset.tabla;

            const tipo = document.getElementById(
                `tipoDeCampo${tabla}`
            );

            if (!tipo) return;

            if (document.getElementById(`Opciones${tabla}`)) return;

            const opciones = document.createElement("textarea");

            opciones.id = `Opciones${tabla}`;
            opciones.placeholder = "Escribe una opción por renglón";
            opciones.className = "configuracion-columna";
            opciones.rows = 4;

            const informacion = document.createElement("textarea");

            informacion.id = `Informacion${tabla}`;
            informacion.placeholder = "Información del encabezado";
            informacion.className = "configuracion-columna";
            informacion.rows = 3;

            tipo.after(opciones, informacion);

            function mostrarOpciones() {

                opciones.hidden = tipo.value !== "select";

            }

            tipo.addEventListener("change", mostrarOpciones);

            mostrarOpciones();

        });

}


prepararConfiguracionColumnasExtra();













function agregarMarcasColor(fila, revision) {
    for (const celda of fila.cells) {
        if (celda.querySelector('.marca-color-revision')) continue;

        // Usar el nombre del campo RO cuando exista (no su data-campo).
        const ro = celda.querySelector('.check-verificacion[name$="RO"]');
        const campo = celda.querySelector(
            'input[name]:not([type="hidden"]):not([type="checkbox"]):not([type="file"]):not(.check-verificacion), textarea[name], select[name]'
        ) || celda.querySelector('input[type="file"][name]');
        let nombre = ro ? ro.name.slice(0, -2) : campo?.name;
        if (!nombre) continue; // No marca el número ni las acciones de fila.

        // En T4, revisión usa URL y dependencias usa input file.
        nombre = nombre.replace(/^url(?=CotizacionAdquisicion2?_T4R\d+$)/i, '');

        const marca = document.createElement('input');
        marca.type = 'hidden';
        // El prefijo y mayúsculas evitan interferir con los selectores
        // y las búsquedas de nombres de cotizaciones del código existente.
        marca.name = `Color_${nombre.toUpperCase()}`;
        marca.className = 'marca-color-revision';
        marca.value = '';
        celda.appendChild(marca);

        if (!revision) continue;

        const controles = document.createElement('div');
        controles.className = 'marcas-revision';
        controles.setAttribute('role', 'group');
        controles.setAttribute('aria-label', 'Color de revisión');
        const etiquetas = { Am: 'Amarillo', Az: 'Azul', R: 'Rojo' };

        for (const color of ['Am', 'Az', 'R']) {
            const boton = document.createElement('button');
            boton.type = 'button';
            boton.className = 'marca-revision-boton';
            boton.dataset.marca = color;
            boton.textContent = color;
            boton.title = etiquetas[color];
            boton.setAttribute('aria-label', etiquetas[color]);
            boton.setAttribute('aria-pressed', 'false');

            boton.addEventListener('click', () => {
                // Pulsar nuevamente el mismo color quita la marca.
                marca.value = marca.value === color ? '' : color;
                pintarMarcaRevision(marca);
                // Dispara el autoguardado que ya escucha el evento input.
                marca.dispatchEvent(new Event('input', { bubbles: true }));
            });
            controles.appendChild(boton);
        }
        celda.appendChild(controles);
    }
}

function pintarMarcaRevision(marca) {
    const celda = marca.closest('td');
    if (!celda) return;
    const color = ['Am', 'Az', 'R'].includes(marca.value) ? marca.value : '';
    marca.value = color;
    if (color) {
        celda.dataset.colorRevision = color;
    } else {
        delete celda.dataset.colorRevision;
    }
    celda.querySelectorAll('.marca-revision-boton').forEach(boton => {
        boton.setAttribute('aria-pressed', String(boton.dataset.marca === color));
    });
}

// Llamar al final de restaurarTabla(data), en los dos archivos JS.
function restaurarColoresRevision(data) {
    document.querySelectorAll('#miFormulario .marca-color-revision').forEach(marca => {
        marca.value = data?.[marca.name] ?? '';
        pintarMarcaRevision(marca);
    });
}

function agregarFila(columnas = columnasExtra){
  const tbody = document.getElementById("tablaBody");
  const i = obtenerNumeroFila1();
  const fila = document.createElement("tr");
 fila.innerHTML = `

    <td data-columna="NFila">
        ${i}
    </td>

    <td data-columna="ProgramaT_1">
        <textarea
            name="Programa_T1R${i}"
            class="auto-expand input_tabla obligatorio"
            rows="1"
            style="resize:none;"
            aria-label="Programas académicos, servicios o actividades de la dependencia"
        > </textarea>

        <input
            name="Programa_T1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Programa_T1R${i}RO"
            data-campo="Programa_T1R${i}"
        >
    </td>

    <td data-columna="UsuariosH1T_1">
        <input
            type="number"
            name="Usuarios1_T1R${i}"
            class="input_tabla"
            aria-label="Usuarios1"
        >

        <input
            name="Usuarios1_T1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios1_T1R${i}RO"
            data-campo="Usuarios1_T1R${i}"
        >
    </td>

    <td data-columna="UsuariosM1T_1">
            <input
            type="number"
            name="Usuarios2_T1R${i}"
            class="input_tabla"
            aria-label="Usuarios2"
        >

        <input
            name="Usuarios2_T1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios2_T1R${i}RO"
            data-campo="Usuarios2_T1R${i}"
        >
    </td>

    <td data-columna="UsuariosH2T_1">
            <input
            type="number"
            name="Usuarios3_T1R${i}"
            class="input_tabla"
            aria-label="Usuarios3"
        >

        <input
            name="Usuarios3_T1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios3_T1R${i}RO"
            data-campo="Usuarios3_T1R${i}"
        >
    </td>

    <td data-columna="UsuariosM2T_1">
            <input
            type="number"
            name="Usuarios4_T1R${i}"
            class="input_tabla"
            aria-label="Usuarios4"
        >

        <input
            name="Usuarios4_T1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios4_T1R${i}RO"
            data-campo="Usuarios4_T1R${i}"
        >
    </td>

    <td data-columna="UsuariosH3T_1">
        <input
            type="number"
            name="Usuarios5_T1R${i}"
            class="input_tabla"
            aria-label="Usuarios5"
        >

        <input
            name="Usuarios5_T1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios5_T1R${i}RO"
            data-campo="Usuarios5_T1R${i}"
        >
    </td>

    <td data-columna="UsuariosM3T_1">
        <input
            type="number"
            name="Usuarios6_T1R${i}"
            class="input_tabla"
            aria-label="Usuarios6"
        >

        <input
            name="Usuarios6_T1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios6_T1R${i}RO"
            data-campo="Usuarios6_T1R${i}"
        >
    </td>

    <td data-columna="UsuariosH4T_1">
        <input
            type="number"
            name="Usuarios7_T1R${i}"
            class="input_tabla"
            aria-label="Usuarios7"
        >

        <input
            name="Usuarios7_T1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios7_T1R${i}RO"
            data-campo="Usuarios7_T1R${i}"
        >
    </td>

    <td data-columna="UsuariosM4T_1">
        <input
            type="number"
            name="Usuarios8_T1R${i}"
            class="input_tabla"
            aria-label="Usuarios8"
        >

        <input
            name="Usuarios8_T1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios8_T1R${i}RO"
            data-campo="Usuarios8_T1R${i}"
        >
    </td>

    <td data-columna="UsuariosH5T_1">
        <input
            type="number"
            name="Usuarios9_T1R${i}"
            class="input_tabla"
            aria-label="Usuarios9"
        >

        <input
            name="Usuarios9_T1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios9_T1R${i}RO"
            data-campo="Usuarios9_T1R${i}"
        >
    </td>

    <td data-columna="UsuariosM5T_1">
        <input
            type="number"
            name="Usuarios10_T1R${i}"
            class="input_tabla"
            aria-label="Usuarios10"
        >

        <input
            name="Usuarios10_T1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios10_T1R${i}RO"
            data-campo="Usuarios10_T1R${i}"
        >
    </td>
`;

agregarColumna(fila, i, "T1", columnas.T1 ?? []);
agregarMarcasColor(fila, true);

tbody.appendChild(fila);
ocultarColumnasOriginales("T1", columnasExtra);
activarAutoExpand(fila);
// agregarColumna(fila,i,columnasExtra);

   
}



//Le pasamos 3 argumentos a la funcion de agregar columnas:
//  1.- el numero de fila.(esto para generar los id y name de cada campo)
// 2.-numero de columnas a agregar extras.
// 3.- los tipo de dato de los que se haran cada campo.(select,file,text,etc)

/*
function agregarColumna(nFila,nColE,tipodeDatos){
  const tbody=document.getElementById("tablaBody");
  let renglon=document.getElementById(`filaR${nFila}`);   
  let celda;
  for(let i=1;i<=nColE;i++){  
             celda=null;
             celda=document.createElement("td");    
             celda.innerHTML =`<input
                                      type="text"
                                      name="extraC${i}R${nFila}"
                                      class="input_tabla"
                                      aria-label="extra Columna${i} Renglon ${nFila}"
                              >` ;
        renglon.appendChild(celda);
  }
 
  */






  










function agregarColumna(renglon,nFila,tabla,columnas, revision = true) {

    

    columnas.filter(columna => columna.activo !== false)
            .forEach(columna => {

                  const celda = document.createElement("td");
//                const nombre = `extraC${columna.id}_T1R${nFila}`;
                  celda.classList.add("columna-extra");
         
                  const nombre = `extraC${columna.id}_${tabla}R${nFila}`; 

                 const campo = document.createElement(columna.tipo);
                       celda.dataset.columna = `extraC${columna.id}`;
                       campo.name = nombre;
                       campo.className = "input_tabla";
                       campo.setAttribute("aria-label", columna.encabezado);
                       if (columna.tipo === "input") {

                                   campo.type = "text";

                       }

                      if (columna.tipo === "textarea") {

                                     campo.rows = 1;
                                     campo.style.resize = "none";
                                     campo.classList.add("auto-expand");

                     }

                    if (columna.tipo === "select") {

                                    campo.add(new Option("-- Selecciona --", ""));

                                   (columna.opciones ?? []).forEach(opcion => {

                                    campo.add(new Option(opcion, opcion));

                                   });

                    }
                     const  campoRO = document.createElement("input");

                           
                           campoRO.name = `${nombre}RO`;
                           campoRO.id = `${nombre}RO`;
                           
                           campoRO.dataset.campo = nombre;
                           if(revision){
                                        campoRO.type = "checkbox";
                                        campoRO.className = "check-verificacion";
                           }else{
                                   campoRO.type = "text";
                                   campoRO.readOnly = true;
                                   campoRO.className = "paso check-verificacion";
                           };
                           
                           
                           celda.appendChild(campo);
                           celda.appendChild(campoRO);
                           const celdaEliminar =
                           renglon.querySelector(".borrar-fila")?.closest("td");

                           renglon.insertBefore(celda, celdaEliminar ?? null);
                           // renglon.appendChild(celda);

          });
}  




/*
function construirEncabezados(tabla,columnas = []) {

    const encabezado = document.getElementById(`encabezados${tabla}`);

    if(!encabezado) return;

    encabezado.querySelectorAll(".columna-extra")
        .forEach(celda => celda.remove());

    columnas.filter(columna => columna.activo !== false)
            .forEach(columna => {

                         const th = document.createElement("th");

                              th.textContent = columna.encabezado;
                              th.classList.add("columna-extra");
                              th.dataset.columna = `extraC${columna.id}`;
                              const ultimaCelda =
                                                 encabezado.querySelector("[data-acciones]");

                                                encabezado.insertBefore(th, ultimaCelda ?? null);  

//                              encabezado.appendChild(th);

    });
     activarFiltrosExcel(encabezado.closest("table"));
}

*/

function construirEncabezados(tabla, columnas = []) {

    const encabezado = document.getElementById(
        `encabezados${tabla}`
    );

    if (!encabezado) return;

    cerrarFieldsetsObservacion();

    if (typeof cerrarInformacion === "function") {
        cerrarInformacion();
    }

    encabezado.querySelectorAll(".columna-extra")
        .forEach(celda => celda.remove());

    // CONSTRUIR OBSERVACIONES

    columnas.forEach(columna => {

        construirObservacionExtra(tabla, columna, true);

    });

    // CONSTRUIR ENCABEZADOS

    columnas.filter(columna => columna.activo !== false)
        .forEach(columna => {

            const th = document.createElement("th");

            th.textContent = columna.encabezado;

            th.classList.add("columna-extra");

            th.dataset.columna = `extraC${columna.id}`;

            agregarBotonesEncabezadoExtra(
                th,
                tabla,
                columna
            );

            const ultimaCelda = encabezado.querySelector(
                "[data-acciones]"
            );

            encabezado.insertBefore(
                th,
                ultimaCelda ?? null
            );

        });

    activarFiltrosExcel(encabezado.closest("table"));

}


function construirTodosLosEncabezados() {

    const tablas = [
        "T1", "T1_1", "T2", "T3",
        "TP", "TC", "T4", "T5"
    ];

    tablas.forEach(tabla => {

        construirEncabezados(
            tabla,
            columnasExtra[tabla] ?? []
        );

    });
}





 





/*
function agregarFila1_1(columnas = columnasExtra){

const tbody = document.getElementById("tablaBody1_1");
    const i = obtenerNumeroFila1_1();
    const fila = document.createElement("tr");
    
    fila.innerHTML = `

    <td>
        ${i}
    </td>

    <td>
        <textarea
            name="Programa_T1_1R${i}"
            class="auto-expand input_tabla obligatorio"
            rows="1"
            style="resize:none;"
            aria-label="Programas académicos, servicios o actividades de la dependencia"
        > </textarea>

        <input
            name="Programa_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Programa_T1_1R${i}RO"
            data-campo="Programa_T1_1R${i}"
        >
    </td>

    <td>
        <input
            type="number"
            name="Usuarios1_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios1"
        >

        <input
            name="Usuarios1_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios1_T1_1R${i}RO"
            data-campo="Usuarios1_T1_1R${i}"
        >
    </td>

    <td>
        <input
            type="number"
            name="Usuarios2_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios2"
        >

        <input
            name="Usuarios2_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios2_T1_1R${i}RO"
            data-campo="Usuarios2_T1_1R${i}"
        >
    </td>

    <td>
        <input
            type="number"
            name="Usuarios3_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios3"
        >

        <input
            name="Usuarios3_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios3_T1_1R${i}RO"
            data-campo="Usuarios3_T1_1R${i}"
        >
    </td>

    <td>
        <input
            type="number"
            name="Usuarios4_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios4"
        >

        <input
            name="Usuarios4_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios4_T1_1R${i}RO"
            data-campo="Usuarios4_T1_1R${i}"
        >
    </td>

    <td>
        <input
            type="number"
            name="Usuarios5_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios5"
        >

        <input
            name="Usuarios5_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios5_T1_1R${i}RO"
            data-campo="Usuarios5_T1_1R${i}"
        >
    </td>

    <td>
        <input
            type="number"
            name="Usuarios6_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios6"
        >

        <input
            name="Usuarios6_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios6_T1_1R${i}RO"
            data-campo="Usuarios6_T1_1R${i}"
        >
    </td>

    <td>
        <input
            type="number"
            name="Usuarios7_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios7"
        >

        <input
            name="Usuarios7_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios7_T1_1R${i}RO"
            data-campo="Usuarios7_T1_1R${i}"
        >
    </td>

    <td>
        <input
            type="number"
            name="Usuarios8_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios8"
        >

        <input
            name="Usuarios8_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios8_T1_1R${i}RO"
            data-campo="Usuarios8_T1_1R${i}"
        >
    </td>

    <td>
        <input
            type="number"
            name="Usuarios9_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios9"
        >

        <input
            name="Usuarios9_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios9_T1_1R${i}RO"
            data-campo="Usuarios9_T1_1R${i}"
        >
    </td>

    <td>
        <input
            type="number"
            name="Usuarios10_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios10"
        >

        <input
            name="Usuarios10_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios10_T1_1R${i}RO"
            data-campo="Usuarios10_T1_1R${i}"
        >
    </td>
`;
     agregarColumna(fila, i, "T1_1", columnas.T1_1 ?? []);
    tbody.appendChild(fila);
    activarAutoExpand(fila);
}


*/

function agregarFila1_1(columnas = columnasExtra){

const tbody = document.getElementById("tablaBody1_1");
    const i = obtenerNumeroFila1_1();
    const fila = document.createElement("tr");
    
    fila.innerHTML = `

    <td data-columna="NFila_T1_1">
        ${i}
    </td>

    <td data-columna="Programa_T1_1">
        <textarea
            name="Programa_T1_1R${i}"
            class="auto-expand input_tabla obligatorio"
            rows="1"
            style="resize:none;"
            aria-label="Programas académicos, servicios o actividades de la dependencia"
        > </textarea>

        <input
            name="Programa_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Programa_T1_1R${i}RO"
            data-campo="Programa_T1_1R${i}"
        >
    </td>

    <td data-columna="UsuariosH1T1_1">
        <input
            type="number"
            name="Usuarios1_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios1"
        >

        <input
            name="Usuarios1_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios1_T1_1R${i}RO"
            data-campo="Usuarios1_T1_1R${i}"
        >
    </td>

    <td data-columna="UsuariosM1T1_1">
        <input
            type="number"
            name="Usuarios2_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios2"
        >

        <input
            name="Usuarios2_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios2_T1_1R${i}RO"
            data-campo="Usuarios2_T1_1R${i}"
        >
    </td>

    <td data-columna="UsuariosH2T1_1">
        <input
            type="number"
            name="Usuarios3_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios3"
        >

        <input
            name="Usuarios3_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios3_T1_1R${i}RO"
            data-campo="Usuarios3_T1_1R${i}"
        >
    </td>

    <td data-columna="UsuariosM2T1_1">
        <input
            type="number"
            name="Usuarios4_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios4"
        >

        <input
            name="Usuarios4_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios4_T1_1R${i}RO"
            data-campo="Usuarios4_T1_1R${i}"
        >
    </td>

    <td data-columna="UsuariosH3T1_1">
        <input
            type="number"
            name="Usuarios5_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios5"
        >

        <input
            name="Usuarios5_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios5_T1_1R${i}RO"
            data-campo="Usuarios5_T1_1R${i}"
        >
    </td>

    <td data-columna="UsuariosM3T1_1">
        <input
            type="number"
            name="Usuarios6_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios6"
        >

        <input
            name="Usuarios6_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios6_T1_1R${i}RO"
            data-campo="Usuarios6_T1_1R${i}"
        >
    </td>

    <td data-columna="UsuariosH4T1_1">
        <input
            type="number"
            name="Usuarios7_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios7"
        >

        <input
            name="Usuarios7_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios7_T1_1R${i}RO"
            data-campo="Usuarios7_T1_1R${i}"
        >
    </td>

    <td data-columna="UsuariosM4T1_1">
        <input
            type="number"
            name="Usuarios8_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios8"
        >

        <input
            name="Usuarios8_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios8_T1_1R${i}RO"
            data-campo="Usuarios8_T1_1R${i}"
        >
    </td>

    <td data-columna="UsuariosH5T1_1">
        <input
            type="number"
            name="Usuarios9_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios9"
        >

        <input
            name="Usuarios9_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios9_T1_1R${i}RO"
            data-campo="Usuarios9_T1_1R${i}"
        >
    </td>

    <td data-columna="UsuariosM5T1_1">
        <input
            type="number"
            name="Usuarios10_T1_1R${i}"
            class="input_tabla"
            aria-label="Usuarios10"
        >

        <input
            name="Usuarios10_T1_1R${i}RO"
            type="checkbox"
            class="check-verificacion"
            id="Usuarios10_T1_1R${i}RO"
            data-campo="Usuarios10_T1_1R${i}"
        >
    </td>
`;
     agregarColumna(fila, i, "T1_1", columnas.T1_1 ?? []);
     agregarMarcasColor(fila, true);


     tbody.appendChild(fila);
     ocultarColumnasOriginales("T1_1", columnasExtra);
     activarAutoExpand(fila);
}













//*-----------------------Agregar fila tabla 3/Cambio de nombre visualmente*
/*
function agregarFila2(columnas = columnasExtra) {

    const tbody = document.getElementById("tablaBody2");
    const i = obtenerNumeroFila2();

    const fila = document.createElement("tr");

    fila.innerHTML = `

        <td>
            ${i}
        </td>
        
        <td>
            <input
                name="LOC_Edificio_T2R${i}"
                id="LOC_Edificio_T2R${i}"
                class="tabla_select"
                data-completar="LOCEdificioS_T2R${i}"
                aria-label="LOC_Edificio"
                >
            <input
                name="LOC_Edificio_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="LOC_Edificio_T2R${i}RO"
                data-campo="LOC_Edificio_T2R${i}"
            >    
        </td>


        <td>
            <select
                id="Edificio_T2R${i}"
                name="Edificio_T2R${i}"
                class="tabla_select"
                aria-label="Edificio">

                <option value="">
                    -- Selecciona un edificio--
                </option>

            </select>
            <input
                name="Edificio_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Edificio_T2R${i}RO"
                data-campo="Edificio_T2R${i}"
            >
        </td>

        <td>
            <select
                id  ="Nivel_T2R${i}"
                name="Nivel_T2R${i}"
                class="input_tabla"
                data-completar="LOCNivelS_T2R${i}"
                aria-label="Nivel"
            >
                <option value="">-- Selecciona un nivel --</option>
                <option value="Nivel 1" data-Valor2="N1">Nivel 1</option>
                <option value="Nivel 2" data-Valor2="N2">Nivel 2</option>
                <option value="Nivel 3" data-Valor2="N3">Nivel 3</option>
                <option value="Nivel 4" data-Valor2="N4">Nivel 4</option>
                <option value="Nivel 5" data-Valor2="N5">Nivel 5</option>
                <option value="Nivel 6" data-Valor2="N6">Nivel 6</option>
                <option value="Nivel 7" data-Valor2="N7">Nivel 7</option>
                <option value="Nivel 8" data-Valor2="N8">Nivel 8</option>
                <option value="Nivel 9" data-Valor2="N9">Nivel 9</option>
                <option value="Nivel 10" data-Valor2="N10" >Nivel 10</option>
                <option value="Nivel 11" data-Valor2="N11" >Nivel 11</option>
            </select>

            <input
                name="Nivel_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Nivel_T2R${i}RO"
                data-campo="Nivel_Select_T2R${i}"
            >
        </td>
        <td>
            <input
                id="LOCEspacio_T2R${i}"
                name="LOCEspacio_T2R${i}"
                class="input_tabla"
                data-completar="LOCEspacioS_T2R${i}"
                aria-label="LOCEspacio"
            >

            <input
                name="LOCEspacio_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="LOCEspacio_T2R${i}RO"
                data-campo="LOCEspacio_T2R${i}"
            >
        </td>



        <td>
            <div class="espacioVisible">
            <span class="claves" id="LOCEdificioS_T2R${i}"></span>
            <span class="claves" >-</span>
            <span class="claves" id="LOCNivelS_T2R${i}"></span>
            <span class="claves" >-</span>
            <span class="claves" id="LOCEspacioS_T2R${i}"></span>
            <input
                name="Espacio_Visible_T2R${i}"
                id="Espacio_Visible_T2R${i}"
                class="input_tabla "
                data-edificio="LOCEdificioS_T2R${i}"
                data-nivel="LOCNivelS_T2R${i}"
                data-espacio="LOCEspacioS_T2R${i}"
                data-espacio2="Espacio_T2R${i}"
                aria-label="Espacio"
            >
            </div>
            <input
                id="Espacio_T2R${i}"
                name="Espacio_T2R${i}"
                class="input_tabla pruebaSelect"
                aria-label="Espacio"
            >

            <input
                name="Espacio_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Espacio_T2R${i}RO"
                data-campo="Espacio_T2R${i}"
            >
        </td>

        <td class="cantidadCol">
            <input
                type="number"
                name="Largo_T2R${i}"
                class="input_tabla"
                aria-label="Largo"
            >

            <input
                name="Largo_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Largo_T2R${i}RO"
                data-campo="Largo_T2R${i}"
            >
        </td>

        <td class="cantidadCol">
            <input
                type="number"
                name="Ancho_T2R${i}"
                class="input_tabla"
                aria-label="Ancho"
            >

            <input
                name="Ancho_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Ancho_T2R${i}RO"
                data-campo="Ancho_T2R${i}"
            >
        </td>

        <td class="cantidadCol">
            <input
                type="number"
                name="Alumnos_T2R${i}"
                class="input_tabla"
                aria-label="Numero de Alumnos"
            >

            <input
                name="Alumnos_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Alumnos_T2R${i}RO"
                data-campo="Alumnos_T2R${i}"
            >
        </td>

        <td class="cantidadCol">
            <input
                type="number"
                name="Horas_T2R${i}"
                class="input_tabla"
                aria-label="Horas de Servicio"
            >

            <input
                name="Horas_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Horas_T2R${i}RO"
                data-campo="Horas_T2R${i}"
            >
        </td>
    `;
    agregarColumna(fila, i, "T2", columnas.T2 ?? []);
    tbody.appendChild(fila);

    activarAutoExpand(fila);
}
*/

function agregarFila2(columnas = columnasExtra) {

    const tbody = document.getElementById("tablaBody2");
    const i = obtenerNumeroFila2();

    const fila = document.createElement("tr");

    fila.innerHTML = `

        <td data-columna="NFila_T2">
            ${i}
        </td>
        
        <td data-columna="LOC_EdT2R">
            <input
                name="LOC_Edificio_T2R${i}"
                id="LOC_Edificio_T2R${i}"
                class="tabla_select"
                data-completar="LOCEdificioS_T2R${i}"
                aria-label="LOC_Edificio"
                >
            <input
                name="LOC_Edificio_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="LOC_Edificio_T2R${i}RO"
                data-campo="LOC_Edificio_T2R${i}"
            >    
        </td>


        <td data-columna="Edif_T2">
            <select
                id="Edificio_T2R${i}"
                name="Edificio_T2R${i}"
                class="tabla_select"
                aria-label="Edificio">

                <option value="">
                    -- Selecciona un edificio--
                </option>

            </select>
            <input
                name="Edificio_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Edificio_T2R${i}RO"
                data-campo="Edificio_T2R${i}"
            >
        </td>

        <td data-columna="Nivel_T2">
            <select
                id  ="Nivel_T2R${i}"
                name="Nivel_T2R${i}"
                class="input_tabla"
                data-completar="LOCNivelS_T2R${i}"
                aria-label="Nivel"
            >
                <option value="">-- Selecciona un nivel --</option>
                <option value="Nivel 1" data-Valor2="N1">Nivel 1</option>
                <option value="Nivel 2" data-Valor2="N2">Nivel 2</option>
                <option value="Nivel 3" data-Valor2="N3">Nivel 3</option>
                <option value="Nivel 4" data-Valor2="N4">Nivel 4</option>
                <option value="Nivel 5" data-Valor2="N5">Nivel 5</option>
                <option value="Nivel 6" data-Valor2="N6">Nivel 6</option>
                <option value="Nivel 7" data-Valor2="N7">Nivel 7</option>
                <option value="Nivel 8" data-Valor2="N8">Nivel 8</option>
                <option value="Nivel 9" data-Valor2="N9">Nivel 9</option>
                <option value="Nivel 10" data-Valor2="N10" >Nivel 10</option>
                <option value="Nivel 11" data-Valor2="N11" >Nivel 11</option>
            </select>

            <input
                name="Nivel_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Nivel_T2R${i}RO"
                data-campo="Nivel_Select_T2R${i}"
            >
        </td>
        <td data-columna="LOCEspacio_T2">
            <input
                id="LOCEspacio_T2R${i}"
                name="LOCEspacio_T2R${i}"
                class="input_tabla"
                data-completar="LOCEspacioS_T2R${i}"
                aria-label="LOCEspacio"
            >

            <input
                name="LOCEspacio_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="LOCEspacio_T2R${i}RO"
                data-campo="LOCEspacio_T2R${i}"
            >
        </td>



        <td data-columna="Espacio_T2">
            <div class="espacioVisible">
            <span class="claves" id="LOCEdificioS_T2R${i}"></span>
            <span class="claves" >-</span>
            <span class="claves" id="LOCNivelS_T2R${i}"></span>
            <span class="claves" >-</span>
            <span class="claves" id="LOCEspacioS_T2R${i}"></span>
            <input
                name="Espacio_Visible_T2R${i}"
                id="Espacio_Visible_T2R${i}"
                class="input_tabla "
                data-edificio="LOCEdificioS_T2R${i}"
                data-nivel="LOCNivelS_T2R${i}"
                data-espacio="LOCEspacioS_T2R${i}"
                data-espacio2="Espacio_T2R${i}"
                aria-label="Espacio"
            >
            </div>
            <input
                id="Espacio_T2R${i}"
                name="Espacio_T2R${i}"
                class="input_tabla pruebaSelect"
                aria-label="Espacio"
            >

            <input
                name="Espacio_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Espacio_T2R${i}RO"
                data-campo="Espacio_T2R${i}"
            >
        </td>

        <td class="cantidadCol" data-columna="Largo_T2">
            <input
                type="number"
                name="Largo_T2R${i}"
                class="input_tabla"
                aria-label="Largo"
            >

            <input
                name="Largo_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Largo_T2R${i}RO"
                data-campo="Largo_T2R${i}"
            >
        </td>

        <td class="cantidadCol" data-columna="Ancho_T2">
            <input
                type="number"
                name="Ancho_T2R${i}"
                class="input_tabla"
                aria-label="Ancho"
            >

            <input
                name="Ancho_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Ancho_T2R${i}RO"
                data-campo="Ancho_T2R${i}"
            >
        </td>

        <td class="cantidadCol" data-columna="Alumnos_T2">
            <input
                type="number"
                name="Alumnos_T2R${i}"
                class="input_tabla"
                aria-label="Numero de Alumnos"
            >

            <input
                name="Alumnos_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Alumnos_T2R${i}RO"
                data-campo="Alumnos_T2R${i}"
            >
        </td>

        <td class="cantidadCol" data-columna="Horas_T2">
            <input
                type="number"
                name="Horas_T2R${i}"
                class="input_tabla"
                aria-label="Horas de Servicio"
            >

            <input
                name="Horas_T2R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Horas_T2R${i}RO"
                data-campo="Horas_T2R${i}"
            >
        </td>
    `;
    agregarColumna(fila, i, "T2", columnas.T2 ?? []);
    agregarMarcasColor(fila, true);

    tbody.appendChild(fila);
    ocultarColumnasOriginales("T2", columnasExtra);
    activarAutoExpand(fila);
}








//*-----------------------Agregar fila tabla 3*
/*
function agregarFila3(columnas = columnasExtra) {

    const tbody = document.getElementById("tablaBody3");
    const i = obtenerNumeroFila3();

    const fila = document.createElement("tr");

    fila.innerHTML = `

        <td>
            ${i}
        </td>

        <td>
            <input
                name="Edificio_T3R${i}"
                class="input_tabla"
                aria-label="Edificio"
            >

            <input
                name="Edificio_T3R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Edificio_T3R${i}RO"
                data-campo="Edificio_T3R${i}"
            >
        </td>

        <td>
            <input
                type="number"
                name="MetrosCuadrados_T3R${i}"
                class="input_tabla"
                aria-label="MetrosCuadrados"
            >

            <input
                name="MetrosCuadrados_T3R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="MetrosCuadrados_T3R${i}RO"
                data-campo="MetrosCuadrados_T3R${i}"
            >
        </td>

    `;
    agregarColumna(fila, i, "T3", columnas.T3 ?? []); 
    tbody.appendChild(fila);

    activarAutoExpand(fila);
}
*/

function agregarFila3(columnas = columnasExtra) {

    const tbody = document.getElementById("tablaBody3");
    const i = obtenerNumeroFila3();

    const fila = document.createElement("tr");

    fila.innerHTML = `

        <td data-columna="NFila_T3">
            ${i}
        </td>

        <td data-columna="Edificio_T3">
            <input
                name="Edificio_T3R${i}"
                class="input_tabla"
                aria-label="Edificio"
            >

            <input
                name="Edificio_T3R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Edificio_T3R${i}RO"
                data-campo="Edificio_T3R${i}"
            >
        </td>

        <td data-columna="M2_T3">
            <input
                type="number"
                name="MetrosCuadrados_T3R${i}"
                class="input_tabla"
                aria-label="MetrosCuadrados"
            >

            <input
                name="MetrosCuadrados_T3R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="MetrosCuadrados_T3R${i}RO"
                data-campo="MetrosCuadrados_T3R${i}"
            >
        </td>

    `;
    agregarColumna(fila, i, "T3", columnas.T3 ?? []); 
    agregarMarcasColor(fila, true);

    tbody.appendChild(fila);
    ocultarColumnasOriginales("T3", columnasExtra);
    activarAutoExpand(fila);
}











/*

function agregarFilaP(columnas = columnasExtra){
  const tbodyP = document.getElementById("tablaBodyP");
    const i = obtenerNumeroFilaP();

    const fila = document.createElement("tr");

    fila.innerHTML = `
     <td class="paso">
            <input
                name="nombrePlanos_T3R${i}"
                id="nombrePlanos_T3R${i}"

                class="input_tabla "
                aria-label="Nombre del Plano"
                readonly
            >

        </td>
    
    <td>
            <span
                   id="nombreArchivoPlanos_T3R${i}" 
                   class="nombreArchivo"
                   data-compa="urlPlanos_T3R${i}"
                   data-compa3="nombrePlanos_T3R${i}"
                    >
                </span>

            <textarea
                id="urlPlanos_T3R${i}"
                name="urlPlanos_T3R${i}"
                class="auto-expand input_tabla paso"
                rows="1"
                style="resize:none;"
                aria-label="Url de los planos recibidos"
                readonly
            ></textarea>
        </td>`
        agregarColumna(fila, i, "TP", columnas.TP ?? []);               
        tbodyP.appendChild(fila);

}
*/
function agregarFilaP(columnas = columnasExtra){
  const tbodyP = document.getElementById("tablaBodyP");
    const i = obtenerNumeroFilaP();

    const fila = document.createElement("tr");

    fila.innerHTML = `
     <td class="paso" data-columna="nombrePlanos_TP">
            <input
                name="nombrePlanos_T3R${i}"
                id="nombrePlanos_T3R${i}"

                class="input_tabla "
                aria-label="Nombre del Plano"
                readonly
            >

        </td>
    
    <td data-columna="Planos_TP">
            <span
                   id="nombreArchivoPlanos_T3R${i}" 
                   class="nombreArchivo"
                   data-compa="urlPlanos_T3R${i}"
                   data-compa3="nombrePlanos_T3R${i}"
                    >
                </span>

            <textarea
                id="urlPlanos_T3R${i}"
                name="urlPlanos_T3R${i}"
                class="auto-expand input_tabla paso"
                rows="1"
                style="resize:none;"
                aria-label="Url de los planos recibidos"
                readonly
            ></textarea>
        </td>`
        agregarColumna(fila, i, "TP", columnas.TP ?? []);
        agregarMarcasColor(fila, true);
        
        ocultarColumnasOriginales("TP", columnasExtra);
        tbodyP.appendChild(fila);

}





//-----------------------Agregar fila tabla C
/*  function agregarFilaC(columnas = columnasExtra) {

    const tbody = document.getElementById("tablaCotizaciones");
    const i = obtenerNumeroFilaC();

    const fila = document.createElement("tr");

    fila.innerHTML = ` <td> 
                 ${i}
        </td> 
        <td class="paso">
            <textarea
                name="nombreCotizacion_TCR${i}"
                id="nombreCotizacion_TCR${i}"
                class="auto-expand input_tabla "
                
                rows="1"
                style="resize:none;"
                aria-label="Nombre de la Cotizacion"
            > </textarea>
        </td>

        <td>
        
        <span id="nombrearchivo_TC${i}$"
              class="nombreArchivo"
              data-compa="urlCotizacionAdquisicionG1_TCR${i}"
              data-compa3="nombreCotizacion_TCR${i}"
              ></span>
        
        <textarea
                name="urlCotizacionAdquisicionG1_TCR${i}"
                class="auto-expand input_tabla paso"
                rows="1"
                style="resize:none;"
                aria-label="Url de las Cotizaciones"
                readonly
            > </textarea>
        </td>

        <td class="cantidadCol">

            <input
                type="number"
                name="anio_TCR${i}"
                class="input_tabla"
                aria-label="Año de la cotizacion"
            >

            <input
                name="anio_TCR${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="anio_TCR${i}RO"
                data-campo="anio_TCR${i}"
            >

        </td>

        <td class="paso">
            <textarea
                name="nombreCotizacion2_TCR${i}"
                  id="nombreCotizacion2_TCR${i}"
                class="auto-expand input_tabla class="paso" "
                rows="1"
                style="resize:none;"
                aria-label="Nombre de la Cotizacion 2"
            > </textarea>
        </td>

        <td>
            <span id="nombrearchivo2_TC${i}$"
              class="nombreArchivo"
              data-compa="urlCotizacionAdquisicionG2_TCR${i}"
              data-compa3="nombreCotizacion2_TCR${i}"
              ></span>

            <textarea
                name="urlCotizacionAdquisicionG2_TCR${i}"
                class=" paso auto-expand input_tabla"
                rows="1"
                style="resize:none;"
                aria-label="Url de las Cotizaciones"
                readonly
            > </textarea>
        </td>

        <td>
            <input
                type="number"
                name="anioA2_TCR${i}"
                class="input_tabla"
                aria-label="Año de la cotizacion"
            >

            <input
                name="anioA2_TCR${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="anioA2_TCR${i}RO"
                data-campo="anioA2_TCR${i}"
            >
        </td>
    `;
    agregarColumna(fila, i, "TC", columnas.TC ?? []);
    tbody.appendChild(fila);

    activarAutoExpand(fila);
}
*/



function agregarFilaC(columnas = columnasExtra) {

    const tbody = document.getElementById("tablaCotizaciones");
    const i = obtenerNumeroFilaC();

    const fila = document.createElement("tr");

    fila.innerHTML = `

        <td data-columna="NFilaTC">
            ${i}
        </td>

        <td class="paso" data-columna="nombreCotizacion_TC">
            <textarea
                name="nombreCotizacion_TCR${i}"
                id="nombreCotizacion_TCR${i}"
                class="auto-expand input_tabla "
                
                rows="1"
                style="resize:none;"
                aria-label="Nombre de la Cotizacion"
            > </textarea>
        </td>

        <td data-columna="Cotizacion1_TC">
        
        <span id="nombrearchivo_TC${i}$"
              class="nombreArchivo"
              data-compa="urlCotizacionAdquisicionG1_TCR${i}"
              data-compa3="nombreCotizacion_TCR${i}"
              ></span>
        
        <textarea
                name="urlCotizacionAdquisicionG1_TCR${i}"
                class="auto-expand input_tabla paso"
                rows="1"
                style="resize:none;"
                aria-label="Url de las Cotizaciones"
                readonly
            > </textarea>
        </td>

        <td class="cantidadCol" data-columna="anioCotizacion1_TC">

            <input
                type="number"
                name="anio_TCR${i}"
                class="input_tabla"
                aria-label="Año de la cotizacion"
            >

            <input
                name="anio_TCR${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="anio_TCR${i}RO"
                data-campo="anio_TCR${i}"
            >

        </td>

        <td class="paso" data-columna="nombreCotizacion2_TC">
            <textarea
                name="nombreCotizacion2_TCR${i}"
                  id="nombreCotizacion2_TCR${i}"
                class="auto-expand input_tabla class="paso""
                rows="1"
                style="resize:none;"
                aria-label="Nombre de la Cotizacion 2"
            > </textarea>
        </td>

        <td data-columna="Cotizacion2_TC">
            <span id="nombrearchivo2_TC${i}$"
              class="nombreArchivo"
              data-compa="urlCotizacionAdquisicionG2_TCR${i}"
              data-compa3="nombreCotizacion2_TCR${i}"
              ></span>

            <textarea
                name="urlCotizacionAdquisicionG2_TCR${i}"
                class=" paso auto-expand input_tabla"
                rows="1"
                style="resize:none;"
                aria-label="Url de las Cotizaciones"
                readonly
            > </textarea>
        </td>

        <td data-columna="anioCotizacion2_TC">
            <input
                type="number"
                name="anioA2_TCR${i}"
                class="input_tabla"
                aria-label="Año de la cotizacion"
            >

            <input
                name="anioA2_TCR${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="anioA2_TCR${i}RO"
                data-campo="anioA2_TCR${i}"
            >
        </td>
    `;
    agregarColumna(fila, i, "TC", columnas.TC ?? []);
    agregarMarcasColor(fila, true);

    tbody.appendChild(fila);
    ocultarColumnasOriginales("TC", columnasExtra);
    activarAutoExpand(fila);
}




//*-----------------------Agregar fila tabla 4*


/*

function agregarFila4(columnas = columnasExtra) {

    const tbody = document.getElementById("tablaBody4");
    const i = obtenerNumeroFila4();

    const fila = document.createElement("tr");

    fila.innerHTML = `

        <td>
            ${i}
        </td>

        <td>

        <button
        type="button"
        class="programa-multiple-btn"
        data-menu="menuPrograma_T4R${i}"
    >--Seleccionar programas--
    </button>

    <div
        id="menuPrograma_T4R${i}"
        class="programa-menu"
        data-input="ProgramaAcademico_T4R${i}"
        data-seleccion="ProgramaAcademicoSeleccionados_T4R${i}"
          
        >


       
    </div>
            <textarea
                      id="ProgramaAcademico_T4R${i}"
                      name="ProgramaAcademico_T4R${i}"
                      class="input_tabla programasAcademicosM auto-expand "
                      rows="3"
                      readonly
            ></textarea>

            
            <input
                  type="hidden"
                  id="ProgramaAcademicoSeleccionados_T4R${i}"
                  name="ProgramaAcademicoSeleccionados_T4R${i}"
            >



            <input
                name="ProgramaAcademico_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="ProgramaAcademico_T4R${i}RO"
                data-campo="menuPrograma_T4R${i}"
            >
        </td>




        <td>
            <div class="espacio-eleccion-t4">
            <input
                 type="text"
                 id="ClaveEspacio_Visible_T4R${i}"
                 class="input_tabla clave-espacio-t4"
                 placeholder="Clave"
                 aria-label="Clave del espacio"
                 readonly
            >            
            <select
                id="Espacio_T4R${i}"
                name="Espacio_T4R${i}"
                class="tabla_select"
                aria-label="Espacio">

                <option value="">
                    -- Selecciona un espacio--
                </option>

            </select>
            
            </div>

            <input
                name="Espacio_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Espacio_T4R${i}RO"
                data-campo="Espacio_T4R${i}"
            >
        </td>






        <td>
            <textarea
                name="Clave_T4R${i}"
                class="auto-expand input_tabla"
                rows="1"
                style="resize:none;"
                aria-label="clave"
            ></textarea>

            <input
                name="Clave_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Clave_T4R${i}RO"
                data-campo="Clave_T4R${i}"
            >
        </td>






        <td>
            <textarea
                id="nombredelEquipo_T4R${i}"
                name="nombredelEquipo_T4R${i}"
                class="auto-expand input_tabla obligatorio"
                rows="1"
                style="resize:none;"
                aria-label="Nombre del Equipo"
            ></textarea>

            <input
                name="nombredelEquipo_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="nombredelEquipo_T4R${i}RO"
                data-campo="nombredelEquipo_T4R${i}"
            >
        </td>







        <td class="cantidadCol">

            <input
                type="number"
                id="cantidad_T4R${i}"
                name="cantidad_T4R${i}"
                class="input_tabla"
                aria-label="Cantidad"
            >

            <input
                name="cantidad_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="cantidad_T4R${i}RO"
                data-campo="cantidad_T4R${i}"
            >

        </td>






        <td>
            <textarea
                name="especificaciones_T4R${i}"
                class="auto-expand input_tabla expandible"
                rows="1"
                style="resize:none;"
                aria-label="Especificaciones"
            ></textarea>

            <input
                name="especificaciones_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="especificaciones_T4R${i}RO"
                data-campo="especificaciones_T4R${i}"
            >
        </td>







        <td>
            <textarea
                id="justificacion_T4R${i}"
                name="justificacion_T4R${i}"
                class="auto-expand input_tabla expandible"
                rows="1"
                style="resize:none;"
                aria-label="Justificación"
            ></textarea>

            <input
                name="justificacion_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="justificacion_T4R${i}RO"
                data-campo="justificacion_T4R${i}"
            >
        </td>








        <td>
            <div class="precio-wrapper">

                <span class="peso">$</span>

                <input
                    type="text"
                    name="precio_T4R${i}"
                    class="input_tabla precio unitario"
                    data-cant="cantidad_T4R${i}"
                    data-precio="precioTotal_T4R${i}"
                    oninput="formatearMiles(this)"
                    inputmode="decimal"
                    aria-label="Precio"
                >

            </div>

            <input
                name="precio_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="precio_T4R${i}RO"
                data-campo="precio_T4R${i}"
            >
        </td>
        
        




        <td>
            <div class="precio-wrapper">

                <span class="peso">$</span>

                <input
                    type="text"
                    readonly
                    id="precioTotal_T4R${i}"
                    name="precioTotal_T4R${i}"
                    class="input_tabla precio"
                    oninput="formatearMiles(this)"
                    inputmode="decimal"
                    aria-label="Precio Total mas IVA"
                >

            </div>
            
        </td>
        







        <td>
             <select
                id="nombreCotizacion_T4R${i}"
                name="nombreCotizacion_T4R${i}"
                class="tabla_select"
                aria-label="Nombre del archivo donde esta la Cotizacion del Equipo">

                <option value="">
                    -- Selecciona una cotización--
                </option>

            </select> 
            

            <input
                name="nombreCotizacion_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="nombreCotizacion_T4R${i}RO"
                data-campo="nombreCotizacion_T4R${i}"
            >
        </td>

        <td class="paso">
            <textarea
                name="urlCotizacionAdquisicion_T4R${i}"
                class="auto-expand input_tabla"
                rows="1"
                style="resize:none;"
                aria-label="Url de las Cotizaciones"
            ></textarea>
            
            

            <input
                name="urlCotizacionAdquisicion_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="urlCotizacionAdquisicion_T4R${i}RO"
                data-campo="urlCotizacionAdquisicion_T4R${i}"
            >
        </td>

        <td>
            <div class="precio-wrapper">

                <span class="peso">$</span>

                <input
                    type="text"
                    name="precio2_T4R${i}"
                    class="input_tabla precio unitario"
                    data-cant="cantidad_T4R${i}"
                    data-precio="precioTotal2_T4R${i}"
                    oninput="formatearMiles(this)"
                    inputmode="decimal"
                    aria-label="Precio 2"
                >

            </div>

            <input
                name="precio2_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="precio2_T4R${i}RO"
                data-campo="precio2_T4R${i}"
            >
        </td>

        

        <td>
            <div class="precio-wrapper">

                <span class="peso">$</span>

                <input
                    type="text"
                    readonly
                    id="precioTotal2_T4R${i}"
                    name="precioTotal2_T4R${i}"
                    class="input_tabla precio"
                    oninput="formatearMiles(this)"
                    inputmode="decimal"
                    aria-label="Precio Total mas IVA"
                >

            </div>

        </td>





        <td>
            <select
                id="nombreCotizacion2_T4R${i}"
                name="nombreCotizacion2_T4R${i}"
                class="tabla_select"
                aria-label="Nombre del archivo donde esta la Cotizacion2 del Equipo">

                <option value="">
                    -- Selecciona una cotización--
                </option>

            </select>

            <input
                name="nombreCotizacion2_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="nombreCotizacion2_T4R${i}RO"
                data-campo="nombreCotizacion2_T4R${i}"
            >
        </td>

        <td class="paso">
            <textarea
                name="urlCotizacionAdquisicion2_T4R${i}"
                class="auto-expand input_tabla"
                rows="1"
                style="resize:none;"
                aria-label="Url de las Cotizaciones"
            ></textarea>

            <input
                name="urlCotizacionAdquisicion2_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="urlCotizacionAdquisicion2_T4R${i}RO"
                data-campo="urlCotizacionAdquisicion2_T4R${i}"
            >
        </td>
    `;

     const filaTotal =
     document.getElementById("filaTotalTabla4");
     agregarColumna(fila, i, "T4", columnas.T4 ?? []); 
     if (filaTotal) {
                     tbody.insertBefore(fila, filaTotal);
      } else {
                     tbody.appendChild(fila);
      }
                     activarAutoExpand(fila);
}
*/



function agregarFila4(columnas = columnasExtra) {

    const tbody = document.getElementById("tablaBody4");
    const i = obtenerNumeroFila4();

    const fila = document.createElement("tr");

    fila.innerHTML = `

        <td data-columna="NFilaT4">
            ${i}
        </td>

        <td data-columna="ProgramaAcademico_T4">

        <button
        type="button"
        class="programa-multiple-btn"
        data-menu="menuPrograma_T4R${i}"
    >--Seleccionar programas--
    </button>

    <div
        id="menuPrograma_T4R${i}"
        class="programa-menu"
        data-input="ProgramaAcademico_T4R${i}"
        data-seleccion="ProgramaAcademicoSeleccionados_T4R${i}"
          
        >


       
    </div>
            <textarea
                      id="ProgramaAcademico_T4R${i}"
                      name="ProgramaAcademico_T4R${i}"
                      class="input_tabla programasAcademicosM auto-expand "
                      rows="3"
                      readonly
            ></textarea>

            
            <input
                  type="hidden"
                  id="ProgramaAcademicoSeleccionados_T4R${i}"
                  name="ProgramaAcademicoSeleccionados_T4R${i}"
            >



            <input
                name="ProgramaAcademico_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="ProgramaAcademico_T4R${i}RO"
                data-campo="menuPrograma_T4R${i}"
            >
        </td>




        <td data-columna="Espacio_T4">
            <div class="espacio-eleccion-t4">
            <input
                 type="text"
                 id="ClaveEspacio_Visible_T4R${i}"
                 class="input_tabla clave-espacio-t4"
                 placeholder="Clave"
                 aria-label="Clave del espacio"
                 readonly
            >            
            <select
                id="Espacio_T4R${i}"
                name="Espacio_T4R${i}"
                class="tabla_select"
                aria-label="Espacio">

                <option value="">
                    -- Selecciona un espacio--
                </option>

            </select>
            
            </div>

            <input
                name="Espacio_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Espacio_T4R${i}RO"
                data-campo="Espacio_T4R${i}"
            >
        </td>






        <td data-columna="Clave_T4">
            <textarea
                name="Clave_T4R${i}"
                class="auto-expand input_tabla"
                rows="1"
                style="resize:none;"
                aria-label="clave"
            ></textarea>

            <input
                name="Clave_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Clave_T4R${i}RO"
                data-campo="Clave_T4R${i}"
            >
        </td>






        <td data-columna="nombreDelEquipo_T4">
            <textarea
                id="nombredelEquipo_T4R${i}"
                name="nombredelEquipo_T4R${i}"
                class="auto-expand input_tabla obligatorio"
                rows="1"
                style="resize:none;"
                aria-label="Nombre del Equipo"
            ></textarea>

            <input
                name="nombredelEquipo_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="nombredelEquipo_T4R${i}RO"
                data-campo="nombredelEquipo_T4R${i}"
            >
        </td>







        <td class="cantidadCol" data-columna="cantidad_T4">

            <input
                type="number"
                id="cantidad_T4R${i}"
                name="cantidad_T4R${i}"
                class="input_tabla"
                aria-label="Cantidad"
            >

            <input
                name="cantidad_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="cantidad_T4R${i}RO"
                data-campo="cantidad_T4R${i}"
            >

        </td>






        <td data-columna="especificaciones_T4">
            <textarea
                name="especificaciones_T4R${i}"
                class="auto-expand input_tabla expandible"
                rows="1"
                style="resize:none;"
                aria-label="Especificaciones"
            ></textarea>

            <input
                name="especificaciones_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="especificaciones_T4R${i}RO"
                data-campo="especificaciones_T4R${i}"
            >
        </td>







        <td data-columna="justificacion_T4">
            <textarea
                id="justificacion_T4R${i}"
                name="justificacion_T4R${i}"
                class="auto-expand input_tabla expandible"
                rows="1"
                style="resize:none;"
                aria-label="Justificación"
            ></textarea>

            <input
                name="justificacion_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="justificacion_T4R${i}RO"
                data-campo="justificacion_T4R${i}"
            >
        </td>








        <td data-columna="precio_T4">
            <div class="precio-wrapper">

                <span class="peso">$</span>

                <input
                    type="text"
                    name="precio_T4R${i}"
                    class="input_tabla precio unitario"
                    data-cant="cantidad_T4R${i}"
                    data-precio="precioTotal_T4R${i}"
                    oninput="formatearMiles(this)"
                    inputmode="decimal"
                    aria-label="Precio"
                >

            </div>

            <input
                name="precio_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="precio_T4R${i}RO"
                data-campo="precio_T4R${i}"
            >
        </td>
        
        




        <td data-columna="precioTotal_T4">
            <div class="precio-wrapper">

                <span class="peso">$</span>

                <input
                    type="text"
                    readonly
                    id="precioTotal_T4R${i}"
                    name="precioTotal_T4R${i}"
                    class="input_tabla precio"
                    oninput="formatearMiles(this)"
                    inputmode="decimal"
                    aria-label="Precio Total mas IVA"
                >

            </div>
            
        </td>
        







        <td data-columna="nombreCotizacion_T4">
             <select
                id="nombreCotizacion_T4R${i}"
                name="nombreCotizacion_T4R${i}"
                class="tabla_select"
                aria-label="Nombre del archivo donde esta la Cotizacion del Equipo">

                <option value="">
                    -- Selecciona una cotización--
                </option>

            </select> 
            

            <input
                name="nombreCotizacion_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="nombreCotizacion_T4R${i}RO"
                data-campo="nombreCotizacion_T4R${i}"
            >
        </td>

        <td class="paso" data-columna="Cotizacion1_T4">
            <textarea
                name="urlCotizacionAdquisicion_T4R${i}"
                class="auto-expand input_tabla"
                rows="1"
                style="resize:none;"
                aria-label="Url de las Cotizaciones"
            ></textarea>
            
            

            <input
                name="urlCotizacionAdquisicion_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="urlCotizacionAdquisicion_T4R${i}RO"
                data-campo="urlCotizacionAdquisicion_T4R${i}"
            >
        </td>

        <td data-columna="precio2_T4">
            <div class="precio-wrapper">

                <span class="peso">$</span>

                <input
                    type="text"
                    name="precio2_T4R${i}"
                    class="input_tabla precio unitario"
                    data-cant="cantidad_T4R${i}"
                    data-precio="precioTotal2_T4R${i}"
                    oninput="formatearMiles(this)"
                    inputmode="decimal"
                    aria-label="Precio 2"
                >

            </div>

            <input
                name="precio2_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="precio2_T4R${i}RO"
                data-campo="precio2_T4R${i}"
            >
        </td>

        

        <td data-columna="precioTotal2_T4">
            <div class="precio-wrapper">

                <span class="peso">$</span>

                <input
                    type="text"
                    readonly
                    id="precioTotal2_T4R${i}"
                    name="precioTotal2_T4R${i}"
                    class="input_tabla precio"
                    oninput="formatearMiles(this)"
                    inputmode="decimal"
                    aria-label="Precio Total mas IVA"
                >

            </div>

        </td>





        <td data-columna="nombreCotizacion2_T4">
            <select
                id="nombreCotizacion2_T4R${i}"
                name="nombreCotizacion2_T4R${i}"
                class="tabla_select"
                aria-label="Nombre del archivo donde esta la Cotizacion2 del Equipo">

                <option value="">
                    -- Selecciona una cotización--
                </option>

            </select>

            <input
                name="nombreCotizacion2_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="nombreCotizacion2_T4R${i}RO"
                data-campo="nombreCotizacion2_T4R${i}"
            >
        </td>

        <td class="paso" data-columna="Cotizacion2_T4">
            <textarea
                name="urlCotizacionAdquisicion2_T4R${i}"
                class="auto-expand input_tabla"
                rows="1"
                style="resize:none;"
                aria-label="Url de las Cotizaciones"
            ></textarea>

            <input
                name="urlCotizacionAdquisicion2_T4R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="urlCotizacionAdquisicion2_T4R${i}RO"
                data-campo="urlCotizacionAdquisicion2_T4R${i}"
            >
        </td>
    `;

const filaTotal =
  document.getElementById("filaTotalTabla4");
     agregarColumna(fila, i, "T4", columnas.T4 ?? []);
     
     if (filaTotal) {
  tbody.insertBefore(fila, filaTotal);
} else {
  tbody.appendChild(fila);
}
    ocultarColumnasOriginales("T4", columnasExtra);
    activarAutoExpand(fila);
}



/*
function agregarFila5(columnas = columnasExtra) {

    const tbody = document.getElementById("tablaBody5");
    const i = obtenerNumeroFila5();

    const fila = document.createElement("tr");

    fila.innerHTML = `

        <td>
            ${i}
        </td>



        


       <td>
            <textarea
                name="ProgramaAcademico_T5R${i}"
                class="auto-expand input_tabla obligatorio programasAcademicosM"
                rows="1"
                style="resize:none;"
                aria-label="Programa Académico"
                readonly
                data-relleno="ProgramaAcademico_T4R${i}"
                >
            </textarea>

            </td>




        <td>
            <textarea
                name="Espacio_T5R${i}"
                class="auto-expand input_tabla obligatorio"
                rows="1"
                style="resize:none;"
                aria-label="Espacio"
                data-relleno="Espacio_T4R${i}"
                readonly
                >
            </textarea>

        </td>

        <td>
            <textarea
                name="nombredelEquipo_T5R${i}"
                class="auto-expand input_tabla obligatorio"
                rows="1"
                style="resize:none;"
                aria-label="Nombre del Equipo"
                data-relleno="nombredelEquipo_T4R${i}"
                readonly
                >
            </textarea>
        </td>


        <td>
            
            <textarea
                id="Especificaciones_T5R${i}"
                name="Especificaciones_T5R${i}"
                class="auto-expand input_tabla expandible"
                rows="1"
                style="resize:none;"
                aria-label="Especificaciones">
            </textarea>

            <input
                name="Especificaciones_T5R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Especificaciones_T5R${i}RO"
                data-campo="Especificaciones_T5R${i}"
            >
        </td>

        <td class="cantidadCol">

            <input
                type="number"
                name="cantidadMal_estado_T5R${i}"
                class="input_tabla"
                aria-label="Cantidad en mal estado"
            >

            <input
                name="cantidadMal_estado_T5R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="cantidadMal_estado_T5R${i}RO"
                data-campo="cantidadMal_estado_T5R${i}"
            >

        </td>

        

        <td class="cantidadCol">

            <input
                type="number"
                name="cantidadRegular_estado_T5R${i}"
                class="input_tabla"
                aria-label="Cantidad en estado Regular"
            >

            <input
                name="cantidadRegular_estado_T5R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="cantidadRegular_estado_T5R${i}RO"
                data-campo="cantidadRegular_estado_T5R${i}"
            >

        </td>
        <td class="cantidadCol">

            <input
                type="number"
                name="cantidadBuen_estado_T5R${i}"
                class="input_tabla"
                aria-label="Cantidad en buen estado"
            >

            <input
                name="cantidadBuen_estado_T5R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="cantidadBuen_estado_T5R${i}RO"
                data-campo="cantidadBuen_estado_T5R${i}"
            >

        </td>
    `;
    agregarColumna(fila, i, "T5", columnas.T5 ?? []);
    agregarMarcasColor(fila, true);

    
    tbody.appendChild(fila);

    activarAutoExpand(fila);
}
*/




function agregarFila5(columnas = columnasExtra) {

    const tbody = document.getElementById("tablaBody5");
    const i = obtenerNumeroFila5();

    const fila = document.createElement("tr");

    fila.innerHTML = `

        <td data-columna="NFilaT5">
            ${i}
        </td>



        


<td data-columna="ProgramaAcademico_T5">
            <textarea
                name="ProgramaAcademico_T5R${i}"
                class="auto-expand input_tabla obligatorio programasAcademicosM"
                rows="1"
                style="resize:none;"
                aria-label="Programa Académico"
                readonly
                data-relleno="ProgramaAcademico_T4R${i}"
                >
            </textarea>

            </td>




        <td data-columna="Espacio_T5">
            <textarea
                name="Espacio_T5R${i}"
                class="auto-expand input_tabla obligatorio"
                rows="1"
                style="resize:none;"
                aria-label="Espacio"
                data-relleno="Espacio_T4R${i}"
                readonly
                >
            </textarea>

        </td>

        <td data-columna="nombreDelEquipo_T5">
            <textarea
                name="nombredelEquipo_T5R${i}"
                class="auto-expand input_tabla obligatorio"
                rows="1"
                style="resize:none;"
                aria-label="Nombre del Equipo"
                data-relleno="nombredelEquipo_T4R${i}"
                readonly
                >
            </textarea>
        </td>


        <td data-columna="especificaciones_T5">
            
            <textarea
                id="Especificaciones_T5R${i}"
                name="Especificaciones_T5R${i}"
                class="auto-expand input_tabla expandible"
                rows="1"
                style="resize:none;"
                aria-label="Especificaciones">
            </textarea>

            <input
                name="Especificaciones_T5R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="Especificaciones_T5R${i}RO"
                data-campo="Especificaciones_T5R${i}"
            >
        </td>

        <td class="cantidadCol" data-columna="MalEstado_T5">

            <input
                type="number"
                name="cantidadMal_estado_T5R${i}"
                class="input_tabla"
                aria-label="Cantidad en mal estado"
            >

            <input
                name="cantidadMal_estado_T5R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="cantidadMal_estado_T5R${i}RO"
                data-campo="cantidadMal_estado_T5R${i}"
            >

        </td>

        

        <td class="cantidadCol" data-columna="EstadoReg_T5">

            <input
                type="number"
                name="cantidadRegular_estado_T5R${i}"
                class="input_tabla"
                aria-label="Cantidad en estado Regular"
            >

            <input
                name="cantidadRegular_estado_T5R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="cantidadRegular_estado_T5R${i}RO"
                data-campo="cantidadRegular_estado_T5R${i}"
            >

        </td>
        <td class="cantidadCol" data-columna="BuenEstado_T5">

            <input
                type="number"
                name="cantidadBuen_estado_T5R${i}"
                class="input_tabla"
                aria-label="Cantidad en buen estado"
            >

            <input
                name="cantidadBuen_estado_T5R${i}RO"
                type="checkbox"
                class="check-verificacion"
                id="cantidadBuen_estado_T5R${i}RO"
                data-campo="cantidadBuen_estado_T5R${i}"
            >

        </td>
    `;
    agregarColumna(fila, i, "T5", columnas.T5 ?? []);
    agregarMarcasColor(fila, true);

    tbody.appendChild(fila);
    ocultarColumnasOriginales("T5", columnasExtra);
    activarAutoExpand(fila);
}





function ocultarColumnasOriginales(tabla, configuracion) {

    const ocultas =
        configuracion.columnasOriginalesOcultas?.[tabla] ?? [];

    const encabezado =
        document.getElementById(`encabezados${tabla}`);

    if (!encabezado) return;

    const tablaHTML = encabezado.closest("table");

    tablaHTML.querySelectorAll("[data-columna]")
        .forEach(celda => {

            const identificador = celda.dataset.columna;

            celda.style.display =
                ocultas.includes(identificador)
                    ? "none"
                    : "";

        });

}


function cambiarEstadoColumna(
    configuracion,
    tabla,
    identificador,
    original,
    activo
) {

    if (original) {

        configuracion.columnasOriginalesOcultas ??= {};

        configuracion.columnasOriginalesOcultas[tabla] ??= [];

        const ocultas =
            configuracion.columnasOriginalesOcultas[tabla];

        if (activo) {

            configuracion.columnasOriginalesOcultas[tabla] =
                ocultas.filter(id => id !== identificador);

        } else {

            if (!ocultas.includes(identificador)) {

                ocultas.push(identificador);

            }

        }

    } else {

        const columna = configuracion[tabla]?.find(
            c => String(c.id) === String(identificador)
        );

        if (columna) {

            columna.activo = activo;

        }

    }

}




//------------------------------------Construccion de tabla--------------------------


for (let i = 1; i <= 5; i++) {

  agregarFila();
  agregarFila1_1();
  agregarFila2();
  agregarFila3();
  agregarFilaC();
  agregarFilaP();
  agregarFila4();
  agregarFila5();
}


crearFilaTotalTabla4();

//--------------------------------------------generacion de nombres con claves de edificio, nivel y espacio(LOC) 

document.addEventListener("change", e => {

//    if (!e.target.id?.startsWith("LOC_Edificio_T2R") && !e.target.id?.startsWith("LOCEspacio_T2R")) return;
    
    if (!e.target.matches(
           'input[id^="LOC_Edificio_T2R"]:not([id$="RO"]), ' +
           'input[id^="LOCEspacio_T2R"]:not([id$="RO"])'
     )) return;


    let campo=e.target;
     let campoLLenar=e.target.dataset.completar;
     let inputxLLenar=document.getElementById(campoLLenar);
     inputxLLenar.textContent=campo.value;
     let elemento;

       if(inputxLLenar.id?.startsWith("LOCEdificioS_T2R")){
        elemento = document.querySelector(`[data-edificio="${inputxLLenar.id}"]`);
     }
     if(inputxLLenar.id?.startsWith("LOCEspacioS_T2R")){
        elemento = document.querySelector(`[data-espacio="${inputxLLenar.id}"]`);
     }
     
     
     let edificioI=elemento.dataset.edificio;
     let nivelI=elemento.dataset.nivel;
     let espacioI=elemento.dataset.espacio;
     let espacioInput=elemento.dataset.espacio2;
     let inputEdificioS=document.getElementById(edificioI);
     let inputNivelS   =document.getElementById(nivelI);   
     let inputEspacioS =document.getElementById(espacioI);
     let inputEspacioI =document.getElementById(espacioInput);  
     inputEspacioI.value=inputEdificioS.textContent+"-"+inputNivelS.textContent+"-"+inputEspacioS.textContent+" "+elemento.value;
     actualizarOpcionesEspacios();
});
document.addEventListener("change", e => {

//    if (!e.target.id?.startsWith("Nivel_T2R")) return;
     if (!e.target.matches('select[id^="Nivel_T2R"]')) return;
  
     let campo=e.target;
     let campoLLenar=e.target.dataset.completar;
     let inputxLLenar=document.getElementById(campoLLenar);
     inputxLLenar.textContent=campo.selectedOptions[0].dataset.valor2;
     
    let elemento = document.querySelector(`[data-nivel="${inputxLLenar.id}"]`);

     let edificioI=elemento.dataset.edificio;
     let nivelI=elemento.dataset.nivel;
     let espacioI=elemento.dataset.espacio;
     let espacioInput=elemento.dataset.espacio2;
     let inputEdificioS=document.getElementById(edificioI);
     let inputNivelS   =document.getElementById(nivelI);   
     let inputEspacioS =document.getElementById(espacioI);
     let inputEspacioI =document.getElementById(espacioInput);  
     inputEspacioI.value=inputEdificioS.textContent+"-"+inputNivelS.textContent+"-"+inputEspacioS.textContent+" "+elemento.value;
     actualizarOpcionesEspacios();

});

document.addEventListener("change", e => {

    if (!e.target.id?.startsWith("Espacio_Visible_T2R")) return;
     let campo=e.target;
     
     let edificioI=campo.dataset.edificio;
     let nivelI=campo.dataset.nivel;
     let espacioI=campo.dataset.espacio;
     let espacioInput=campo.dataset.espacio2;
     let inputEdificioS=document.getElementById(edificioI);
     let inputNivelS   =document.getElementById(nivelI);   
     let inputEspacioS =document.getElementById(espacioI);
     let inputEspacioI =document.getElementById(espacioInput);  
     inputEspacioI.value=inputEdificioS.textContent+"-"+inputNivelS.textContent+"-"+inputEspacioS.textContent+" "+campo.value;
     actualizarOpcionesEspacios();
});



function restaurarClavesTabla2(data = {}) {

    document.querySelectorAll(
        "#tablaBody2 tr:not(.ejemplo)"
    ).forEach(fila => {

        // Campo que conserva el nivel guardado
        const nivelGuardado = fila.querySelector(
            '[name^="Nivel_T2R"]:not(.check-verificacion)'
        );

        if (!nivelGuardado) return;

        const valorNivel = String(
            data[nivelGuardado.name] ?? nivelGuardado.value ?? ""
        ).trim();

        // Compatible con Registro y Revisión
        const selectorNivel = fila.querySelector(
            'select[id^="Nivel_Select_T2R"], select[id^="Nivel_T2R"]'
        );

        if (selectorNivel) {
            selectorNivel.value = valorNivel;
        }

        // Buscar data-valor2 en la opción correspondiente
        const opcion = Array.from(
            selectorNivel?.options ?? []
        ).find(option => option.value === valorNivel);

        const coincidencia = valorNivel.match(/^Nivel\s*(\d+)$/i);

        const claveNivel =
            opcion?.dataset.valor2 ??
            (coincidencia ? `N${coincidencia[1]}` : "");

        // Recuperar los tres spans
        const spanEdificio = fila.querySelector(
            '[id^="LOCEdificioS_T2R"]'
        );

        const spanNivel = fila.querySelector(
            '[id^="LOCNivelS_T2R"]'
        );

        const spanEspacio = fila.querySelector(
            '[id^="LOCEspacioS_T2R"]'
        );

        // Recuperar los campos originales
        const campoEdificio = fila.querySelector(
            'input[id^="LOC_Edificio_T2R"]:not(.check-verificacion)'
        );

        const campoEspacio = fila.querySelector(
            'input[id^="LOCEspacio_T2R"]:not(.check-verificacion)'
        );

        if (spanEdificio) {
            spanEdificio.textContent =
                campoEdificio?.value ?? "";
        }

        if (spanNivel) {
            spanNivel.textContent = claveNivel;
        }

        if (spanEspacio) {
            spanEspacio.textContent =
                campoEspacio?.value ?? "";
        }

    });
}







function actualizarOpcionesProgramas() {

    // Obtener todos los programas escritos actualmente en Tabla 1
    const programas = [];

    document.querySelectorAll(
     '#tablaBody textarea[name^="Programa_T1R"], ' +
    '#tablaBody1_1 textarea[name^="Programa_T1_1R"]'
                               ).forEach(input => {

     if (input.classList.contains("check-verificacion")) return;
    //tbody.querySelectorAll('[name^="Programa_T1R"]').forEach(input => {

        const valor = input.value.trim();

        if (!valor) return;

        programas.push(valor);
    });


    // Actualizar todos los selects de Programa de Tabla 4
    document.querySelectorAll(
        '[id^="menuPrograma_T4R"]'
    ).forEach(campo => {

        

          // Guardar los programas que ya estaban seleccionados
        const seleccionados = [
            ...campo.querySelectorAll(
                '.programa-check:checked'
            )
        ].map(check => check.value);


        // Borrar las opciones anteriores
         campo.innerHTML = "";



         const guardados =
             document.getElementById(
                 campo.dataset.seleccion
             );
         
              let seleccionCargada = [];
              
              if (guardados?.value) {
              
                  try {
              
                      seleccionCargada =
                          JSON.parse(guardados.value);
              
                  } catch {
              
                      seleccionCargada = [];
              
                  }
              
              }

const haySeleccionGuardada =
    guardados?.value !== "";

const seleccionAUsar =
    haySeleccionGuardada
        ? seleccionCargada
        : seleccionados;



    
        // Volver a crear las opciones
        programas.forEach(programa => {

            const option = document.createElement("input");
            const etiqueta = document.createElement("label");
            option.type="checkbox";
            
            option.className = "programa-check";
            
      //      option.name=campo.id+"_"+programa;

            
            option.value=programa;
            
            /* if (
                seleccionados.includes(programa)
            ) {
                option.checked = true;
            }

                         if (
                 seleccionCargada.includes(programa)
             ) {
                 option.checked = true;
             }
            */
               option.checked =
               seleccionAUsar.includes(programa);

            etiqueta.appendChild(option);

            etiqueta.appendChild(
                document.createTextNode(
                    " " + programa
                )
            );    
            
            campo.appendChild(etiqueta);
        
        });

        // Conservar la selección si todavía existe
    });
}

tbody.addEventListener("change", e => {

    if (!e.target.name?.startsWith("Programa_T1R")) return;

    actualizarOpcionesProgramas();
});

tbody1.addEventListener("change", e => {
    if (!e.target.matches('textarea[name^="Programa_T1_1R"]')) return;

    actualizarOpcionesProgramas();
});


/*
tbody.addEventListener("change", e => {

    if (!e.target.name?.startsWith("Programa_T1R")) return;

    actualizarOpcionesProgramas();
});

*/

function actualizarOpcionesEdificio() {

    // Obtener todos los programas escritos actualmente en Tabla 1
    const edificios = [];

    tbody3.querySelectorAll(
    '[name^="Edificio_T3R"]'
                             ).forEach(input => {

     if (input.classList.contains("check-verificacion")) return;
    //tbody.querySelectorAll('[name^="Programa_T1R"]').forEach(input => {

        const valor = input.value.trim();

        if (!valor) return;

        edificios.push(valor);
    });


    // Actualizar todos los selects de Programa de Tabla 4
    tbody2.querySelectorAll(
        'select[id^="Edificio_T2R"]'
    ).forEach(select => {

        // Guardar lo que tenía seleccionado
        const valorActual = select.value;

        // Borrar las opciones anteriores
        select.innerHTML =
            '<option value="">Seleccione...</option>';

        // Volver a crear las opciones
        edificios.forEach(edificio => {

            const option = document.createElement("option");

            option.value = edificio;
            option.textContent = edificio;

            select.appendChild(option);
        });

        // Conservar la selección si todavía existe
        select.value = valorActual;
    });
}

tbody3.addEventListener("change", e => {

    if (!e.target.name?.startsWith("Edificio_T3R")) return;

    actualizarOpcionesEdificio();
});



//-----------------------------------------selects- tabla 4.Espacio-------------------------------------------------
/*
function actualizarOpcionesEspacios() {

    const espacios = [];

    tbody2.querySelectorAll('[name^="Espacio_T2R"]').forEach(input => {
         if (input.classList.contains("check-verificacion")) return;
        const valor = input.value.trim();

        if (!valor) return;

        if(!espacios.includes(valor)){
            espacios.push(valor);
        }
    });
    tbody4.querySelectorAll(
        'select[name^="Espacio_T4R"]'
    ).forEach(select => {

        const valorActual = select.value;

        select.innerHTML =
            '<option value="">Seleccione...</option>';

        espacios.forEach(espacio => {

            const option = document.createElement("option");

            option.value = espacio;
            option.textContent = espacio;

            select.appendChild(option);
        });

        select.value = valorActual;
    });
}

*/
//------------------------New function---------------------------

function actualizarOpcionesEspacios(data = null) {

    const espacios = [];

    // Leer espacios reales de Tabla 2
    tbody2.querySelectorAll("tr").forEach(fila => {

        const nombre = fila.querySelector(
            'input[id^="Espacio_Visible_T2R"]:not([id$="RO"])'
        );

        const completo = fila.querySelector(
            'input[id^="Espacio_T2R"]:not([id$="RO"])'
        );

        if (!nombre || !completo) return;

        const texto = nombre.value.trim();
        const valor = completo.value.trim();

        if (!texto || !valor) return;

        // Recuperar la clave que ya muestran tus spans
        const edificio = fila.querySelector(
            '[id^="LOCEdificioS_T2R"]'
        )?.textContent.trim() ?? "";

        const nivel = fila.querySelector(
            '[id^="LOCNivelS_T2R"]'
        )?.textContent.trim() ?? "";

        const espacio = fila.querySelector(
            '[id^="LOCEspacioS_T2R"]'
        )?.textContent.trim() ?? "";

        const clave =
            edificio && nivel && espacio
                ? `${edificio}-${nivel}-${espacio}`
                : "";

        espacios.push({
            origen: completo.id,
            nombre: texto,
            valor: valor,
            clave: clave
        });
    });

    // Actualizar selectores de Tabla 4
    tbody4.querySelectorAll(
        'select[id^="Espacio_Select_T4R"], ' +
        'select[name^="Espacio_T4R"]'
    ).forEach(select => {

        // En Registro existe un input auxiliar.
        // En Revisión el propio select guarda el valor.
        const campoReal = select.dataset.select
            ? document.getElementById(select.dataset.select)
            : select;

        if (!campoReal) return;

        // Identificar el espacio que estaba seleccionado
        const origenAnterior =
            select.selectedOptions[0]?.dataset.origen ?? "";

        const valorGuardado =
            data?.[campoReal.name] ?? campoReal.value;

        // Reconstruir las opciones
        select.innerHTML =
            '<option value="">-- Selecciona un espacio --</option>';

        espacios.forEach(espacio => {

            const option = document.createElement("option");

            // Se muestra solo el nombre
            option.textContent = espacio.nombre;

            // Se conserva el valor completo
            option.value = espacio.valor;

            // Identifica la fila de Tabla 2
            option.dataset.origen = espacio.origen;

            // Clave para el campo contiguo
            option.dataset.clave = espacio.clave;

            select.appendChild(option);
        });

        // Priorizar la misma fila aunque cambie su clave
        const elegido =
            espacios.find(e => e.origen === origenAnterior) ??
            espacios.find(e => e.valor === valorGuardado);

        select.value = elegido?.valor ?? "";

        // Mostrar la clave junto al selector
        const campoClave = select.closest("td")?.querySelector(
            ".clave-espacio-t4"
        );

        if (campoClave) {
            campoClave.value = elegido?.clave ?? "";
        }

        // Sincronizar el campo de envío en Registro
        if (campoReal !== select) {
            campoReal.value = select.value;
        }

        // Sincronizar Tabla 5
        copiarCampoT4aT5(campoReal);

    });
}

/*
document.addEventListener("change", e => {

    if (!e.target.matches(
        'select[id^="Espacio_Select_T4R"], ' +
        'select[name^="Espacio_T4R"]'
    )) return;

    const select = e.target;

    const campoClave = select.closest("td").querySelector(
        ".clave-espacio-t4"
    );

    if (campoClave) {
        campoClave.value =
            select.selectedOptions[0]?.dataset.clave ?? "";
    }

    // Revisión: el select es también el campo de envío
    // y debemos actualizar Tabla 5.
    if (!select.dataset.select) {
        copiarCampoT4aT5(select);
    }

});

*/




tbody4.addEventListener("change", function(e) {

    const select = e.target;

    if (!select.matches(
        'select[name^="Espacio_T4R"]'
    )) return;

    const campoClave = select.closest("td").querySelector(
        ".clave-espacio-t4"
    );

    if (campoClave) {
        campoClave.value =
            select.selectedOptions[0]?.dataset.clave ?? "";
    }

    copiarCampoT4aT5(select);
});






//------------------------------------------



tbody2.addEventListener("change", e => {

    if (!e.target.name?.startsWith("Espacio_T2R")) return;

    actualizarOpcionesEspacios();
});



function actualizarOpcionesCotizacion1() {

    const cotizaciones = [];

    // Leer cada cotización 1 desde su MISMA fila
    tbodyC.querySelectorAll("tr").forEach(fila => {

        const campoNombre = fila.querySelector(
            '[name^="nombreCotizacion_TCR"]'
        );

        const campoUrl = fila.querySelector(
            '[name^="urlCotizacionAdquisicionG1_TCR"]'
        );

        if (!campoNombre) return;

        const nombre = campoNombre.value.trim();
        const url = campoUrl?.value.trim() || "";

        if (!nombre) return;

        cotizaciones.push({
            nombre,
            url
        });
    });


    // Crear opciones en los selects de Cotización 1 de Tabla 4
    tbody4.querySelectorAll(
        'select[name^="nombreCotizacion_T4R"]'
    ).forEach(select => {

        const valorActual = select.value;

        select.innerHTML =
            '<option value="">-- Selecciona una cotización --</option>';

        cotizaciones.forEach(cotizacion => {

            const option = document.createElement("option");

            option.value = cotizacion.nombre;
            option.textContent = cotizacion.nombre;

            // El URL viaja junto con SU nombre
            option.dataset.url = cotizacion.url;

            select.appendChild(option);
        });

        // Conservamos el valor si la opción ya existe
        if (
            cotizaciones.some(
                cotizacion => cotizacion.nombre === valorActual
            )
        ) {
            select.value = valorActual;
        }
    });
}





function actualizarOpcionesCotizacion2() {

    const cotizaciones = [];

    // Leer cada cotización 2 desde su MISMA fila
    tbodyC.querySelectorAll("tr").forEach(fila => {

        const campoNombre = fila.querySelector(
            '[name^="nombreCotizacion2_TCR"]'
        );

        const campoUrl = fila.querySelector(
            '[name^="urlCotizacionAdquisicionG2_TCR"]'
        );

        if (!campoNombre) return;

        const nombre = campoNombre.value.trim();
        const url = campoUrl?.value.trim() || "";

        if (!nombre) return;

        cotizaciones.push({
            nombre,
            url
        });
    });


    // Crear opciones en los selects de Cotización 2 de Tabla 4
    tbody4.querySelectorAll(
        'select[name^="nombreCotizacion2_T4R"]'
    ).forEach(select => {

        const valorActual = select.value;

        select.innerHTML =
            '<option value="">-- Selecciona una cotización --</option>';

        cotizaciones.forEach(cotizacion => {

            const option = document.createElement("option");

            option.value = cotizacion.nombre;
            option.textContent = cotizacion.nombre;

            // El URL correspondiente queda unido a esta opción
            option.dataset.url = cotizacion.url;

            select.appendChild(option);
        });

        if (
            cotizaciones.some(
                cotizacion => cotizacion.nombre === valorActual
            )
        ) {
            select.value = valorActual;
        }
    });
}



tbodyC.addEventListener("change", e => {

    if (!e.target.name?.startsWith("CotizacionAdquisicionG1_TCR")) return;

    actualizarOpcionesCotizacion1();
});

tbodyC.addEventListener("change", e => {

    if (!e.target.name?.startsWith("CotizacionAdquisicionG2_TCR")) return;
    actualizarOpcionesCotizacion2();
});


function actualizarSelects(data){
    document.querySelectorAll(
    '#tablaBody4 select[name^="ProgramaAcademico_T4R"],'+
    '#tablaBody2 select[name^="Edificio_T2R"],' +
    //'#tablaBody4 select[name^="Espacio_T4R"],'+
    '#tablaBody4 select[name^="nombreCotizacion_T4R"],'+
    '#tablaBody4 select[name^="nombreCotizacion2_T4R"]'
).forEach(select => {

    if (data.hasOwnProperty(select.name)) {
        select.value = data[select.name];
    }

});   
}





function cerrarMenusProgramas() {

    document
        .querySelectorAll(".programa-menu")
        .forEach(menu => {

            menu.style.display = "none";
            menu.style.visibility = "";

        });


    document
        .querySelectorAll(".programa-multiple-btn")
        .forEach(boton => {

            boton.setAttribute(
                "aria-expanded",
                "false"
            );

        });
}



function posicionarMenuProgramas(
    boton,
    menu
) {

    const margen = 6;

    const rect =
        boton.getBoundingClientRect();


    // -------------------------------------------------
    // Primero lo mostramos invisible
    // para poder medir su altura real.
    // -------------------------------------------------

    menu.style.display = "block";
    menu.style.visibility = "hidden";

    menu.style.width =
        rect.width + "px";

    menu.style.minWidth =
        rect.width + "px";

    menu.style.maxHeight =
        "300px";


    const altoMenu =
        Math.min(
            menu.scrollHeight,
            300
        );


    const espacioAbajo =
        window.innerHeight -
        rect.bottom -
        margen;


    const espacioArriba =
        rect.top -
        margen;


    // -------------------------------------------------
    // Si abajo no cabe,
    // pero arriba tenemos más espacio,
    // abrimos hacia arriba.
    // -------------------------------------------------

    const abrirArriba =
        espacioAbajo < altoMenu &&
        espacioArriba > espacioAbajo;


    const espacioDisponible =
        abrirArriba
            ? espacioArriba
            : espacioAbajo;


    menu.style.maxHeight =
        Math.max(
            60,
            Math.min(
                300,
                espacioDisponible - 4
            )
        ) + "px";


    // -------------------------------------------------
    // Evitar que se salga lateralmente de la pantalla
    // -------------------------------------------------

    let izquierda =
        rect.left;


    const anchoMenu =
        rect.width;


    if (
        izquierda +
        anchoMenu >
        window.innerWidth -
        margen
    ) {

        izquierda =
            window.innerWidth -
            anchoMenu -
            margen;
    }


    if (izquierda < margen) {

        izquierda =
            margen;
    }


    menu.style.left =
        izquierda + "px";


    // -------------------------------------------------
    // Arriba / abajo
    // -------------------------------------------------

    if (abrirArriba) {

        menu.style.top = "auto";

        menu.style.bottom =
            (
                window.innerHeight -
                rect.top +
                4
            ) + "px";

    } else {

        menu.style.bottom = "auto";

        menu.style.top =
            (rect.bottom + 4) +
            "px";
    }


    menu.style.visibility =
        "visible";
}



document.addEventListener(
    "click",
    function(e) {

        const boton =
            e.target.closest(
                ".programa-multiple-btn"
            );


        // =============================================
        // ABRIR / CERRAR
        // =============================================

        if (boton) {

            e.stopPropagation();


            const menu =
                document.getElementById(
                    boton.dataset.menu
                );


            if (!menu) return;


            const estabaAbierto =
                menu.style.display ===
                "block";


            cerrarMenusProgramas();


            // Si ya estaba abierto,
            // solamente lo cerramos.
            if (estabaAbierto) {
                return;
            }


            // Sacarlo físicamente de la tabla.
            // Esto evita que el overflow
            // de la tabla lo recorte.
            if (
                menu.parentElement !==
                document.body
            ) {

                document.body.appendChild(
                    menu
                );
            }


            posicionarMenuProgramas(
                boton,
                menu
            );


            boton.setAttribute(
                "aria-expanded",
                "true"
            );


            return;
        }


        // =============================================
        // CLIC DENTRO DEL MENÚ
        // NO LO CERRAMOS
        // =============================================

        if (
            e.target.closest(
                ".programa-menu"
            )
        ) {
            return;
        }


        // =============================================
        // CLIC FUERA
        // =============================================

        cerrarMenusProgramas();

    }
);





                              //----------------------------Guadar valores-----------------------------------------------------


document.addEventListener("change", function(e) {

    if (!e.target.classList.contains("programa-check")) {
        return;
    }

    const menu =e.target.closest(".programa-menu");

    if (!menu) return;

    

    const destino =
        document.getElementById(
            menu.dataset.input
        );

    if (!destino) return;

    const guardados =
        document.getElementById(
            menu.dataset.seleccion
        );

    if (!guardados) return;




    const seleccionados = [
        ...menu.querySelectorAll(
            ".programa-check:checked"
        )
    ].map(check => check.value);

    destino.value =
    seleccionados.join("\n");
    destino.dispatchEvent(
    new Event(
        "input",
        {
            bubbles: true
        }
    )
);
    copiarCampoT4aT5(destino);
 //   destino.value =
 //       seleccionados.join(" | ");
    guardados.value =
        JSON.stringify(seleccionados);
});



function copiarCampoT4aT5(origen) {

    document
        .querySelectorAll(
            `#tablaBody5 [data-relleno="${origen.id}"]`
        )
        .forEach(destino => {

            destino.value =
                origen.value;

            if (
                destino.tagName === "TEXTAREA"
            ) {

                destino.style.height =
                    "auto";

                destino.style.height =
                    destino.scrollHeight +
                    "px";
            }

        });
}














//----------------------------------------Archivos y su mecanismo-----------------------------------------------------


document.addEventListener("change", (e) => {

  if (!e.target.matches(".archivoInput")) return;

  const input = e.target;
  const contenedor = input.closest(".contenedorArchivo");

  const nombre = contenedor.querySelector(".nombreArchivo");

  if (input.files.length > 0) {

    nombre.textContent = input.files[0].name;

    input.style.display = "none";

  }

});

document.addEventListener("click", (e) => {

  if (!e.target.matches(".borrarArchivo")) return;

  const contenedor = e.target.closest(".contenedorArchivo");

  const input = contenedor.querySelector(".archivoInput");

  const nombre = contenedor.querySelector(".nombreArchivo");

  input.value = "";

  input.style.display = "block";

  nombre.textContent = "";

});
















//---------------------------Definicion de variables para selects de D Generales-------------------------------

//const secretariaInput = document.getElementById("secretaria");
//const direccionInput = document.getElementById("direccion");
//const nivelInput = document.getElementById("nivel");



const tipoDeSolicitudInput = document.getElementById("tipoDeSolicitud");

const dependenciaInput = document.getElementById("dependencia");
 const dependenciaEncabezado = document.getElementById("dependenciaSolicitud");



function actualizarEncabezado() {

    const dependencia =
        dependenciaInput.options[dependenciaInput.selectedIndex]?.value || "";

    const tipoSolicitud =
        tipoDeSolicitudInput.options[tipoDeSolicitudInput.selectedIndex]?.value || "";

    dependenciaSolicitud.textContent =
        dependencia + " - " + tipoSolicitud;
}



dependenciaInput.addEventListener("change", actualizarEncabezado);



tipoDeSolicitudInput.addEventListener("change", actualizarEncabezado);






      




//-----------------------------------Agregar fila cuando se agrega un equipo---------------------------------------
document.getElementById("tablaBody").addEventListener("change", e => {
  if (!e.target.name?.startsWith("Programa_T1R")) return;

  const filas = document.querySelectorAll("#tablaBody tr");
  const ultimaFila = filas[filas.length - 1];

  if (ultimaFila.contains(e.target)) {
    agregarFila();
  }
});
document.getElementById("tablaBody1_1").addEventListener("change", e => {

        if (!e.target.name?.startsWith("Programa_T1_1R")) return;

        const filas =document.querySelectorAll("#tablaBody1_1 tr");

        const ultimaFila =filas[filas.length - 1];

        if (ultimaFila.contains(e.target)
        ) {
            agregarFila1_1();
        }
    });



document.getElementById("tablaBody2").addEventListener("change", e => {
  if (!e.target.name?.startsWith("Edificio_T2R")) return;

  const filas = document.querySelectorAll("#tablaBody2 tr");
  const ultimaFila = filas[filas.length - 1];

  if (ultimaFila.contains(e.target)) {
    agregarFila2();
    actualizarOpcionesEdificio();
  }
});
document.getElementById("tablaBody3").addEventListener("change", e => {
  if (!e.target.name?.startsWith("Edificio_T3R")) return;

  const filas = document.querySelectorAll("#tablaBody3 tr");
  const ultimaFila = filas[filas.length - 1];

  if (ultimaFila.contains(e.target)) {
    agregarFila3();
  }
});



document.getElementById("tablaCotizaciones").addEventListener("change", e => {
  if (!e.target.name?.startsWith("CotizacionAdquisicionG1_TCR")) return;

  const filas = document.querySelectorAll("#tablaCotizaciones tr");
  const ultimaFila = filas[filas.length - 1];

  if (ultimaFila.contains(e.target)) {
    agregarFilaC();
  }
});
document.getElementById("tablaBodyP").addEventListener("change", e => {
    if (!e.target.name?.startsWith("Planos_T3R")) return;
  const filas = document.querySelectorAll("#tablaBodyP tr");
  const ultimaFila = filas[filas.length - 1];

  if (ultimaFila.contains(e.target)) {
    agregarFilaP();
  }
});



document.getElementById("tablaBody4").addEventListener("change", e => {

    if (!e.target.name?.startsWith("nombredelEquipo_T4R")) {
      return;
    }

    const filas = document.querySelectorAll(
      "#tablaBody4 tr:not(#filaTotalTabla4)"
    );

    const ultimaFila = filas[filas.length - 1];

    if (ultimaFila.contains(e.target)) {

      agregarFila4();
      agregarFila5();
      actualizarOpcionesProgramas();
      actualizarOpcionesEspacios();
      actualizarOpcionesCotizacion1();
      actualizarOpcionesCotizacion2();  
      actualizarTotalesTabla4();
    }
  });







  document
  .getElementById("tablaBody4")
  .addEventListener("input", function(event) {

    if (
      event.target.matches(
        '[name^="cantidad_T4R"],' +
        '[name^="precio_T4R"],' +
        '[name^="precioTotal_T4R"],' +
        '[name^="precio2_T4R"],' +
        '[name^="precioTotal2_T4R"]'
      )
    ) {
      actualizarTotalesTabla4();
    }
  });























//------------------------Evaluacion para borrar---------------------------------------------------------------------------------------------------------------

// Ajuste automatico de celdas con mucho texto

const textareas = document.querySelectorAll(".auto-expand");

function autoResize(textarea) {
  textarea.style.height = "auto";
  textarea.style.height = textarea.scrollHeight + "px";
}

textareas.forEach(textarea => {
  textarea.addEventListener("input", () => autoResize(textarea));

  // Ajusta la altura inicial si ya tiene texto
  autoResize(textarea);
});



let mapaFoliosSO = new Map([
[
    "DAJ-BG-001",
    {
        dependencia: 'Dirección de Asuntos Jurídicos',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "DPP-BG-002",
    {
        dependencia: 'Dirección de Programación y Presupuesto',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESIA-Zacatenco-BG-003",
    {
        dependencia: 'Escuela Superior de Ingeniería y Arquitectura (ESIA), Unidad Zacatenco',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CECyT17-BT-004",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECyT 17) "León, Guanajuato"',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESIA-Tecamachalco-BT-007",
    {
        dependencia: 'Escuela Superior de Ingeniería y Arquitectura (ESIA), Unidad Tecamachalco',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CBG-BT-204",
    {
        dependencia: 'Centro de Biotecnología Genómica (CBG)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CEPROBI-BT-092",
    {
        dependencia: 'Centro de Desarrollo de Productos Bióticos (CEPROBI)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CEPROBI-BG-093",
    {
        dependencia: 'Centro de Desarrollo de Productos Bióticos (CEPROBI)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CECyT10-BG-008",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 10) "Carlos Vallejo Márquez"',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],








[
    "CECyT10-BT-026",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 10) "Carlos Vallejo Márquez"',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CECyT11-BT-209",
    {
        dependencia: 'Centro de Estudios Cientificos y Tecnológicos (CECYT 11) "Wilfrido Massieu"',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CECyT12-BT-024",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 12) "José María Morelos"',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CECyT12-BG-126",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 12) "José María Morelos"',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CECyT13-BG-229",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 13) "Ricardo Flores Magón"',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CECyT15-BT-235",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 15) "Diódoro Antúnez Echegaray"',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CECyT18-BG-073",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 18) "Zacatecas"',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CECyT18-BT-091",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 18) "Zacatecas"',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CECyT18-FV-205",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 18) "Zacatecas"',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "CECyT19-BG-124",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 19) "Tecámac"',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CECyT19-FV-125",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 19) "Tecámac"',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "CECyT19-BT-233",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 19) "Tecámac"',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CECyT2-BT-141",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 2) "Miguel Bernard"',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CECyT2-BG-142",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 2) "Miguel Bernard"',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CECyT20-BT-226",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 20) "Natalia Serdán Alatriste"',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CECyT20-BG-227",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 20) "Natalia Serdán Alatriste"',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CECyT3-BT-055",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 3) "Estanislao Ramírez Ruiz"',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CECyT3-BG-056",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 3) "Estanislao Ramírez Ruiz"',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CECyT3-FV-176",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 3) "Estanislao Ramírez Ruiz"',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "CECyT4-BG-172",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 4) "Lázaro Cárdenas"',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CECyT4-BT-214",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 4) "Lázaro Cárdenas"',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CECyT4-FV-215",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 4) "Lázaro Cárdenas"',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "CECyT7-BG-139",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 7) "Cuauhtémoc"',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CECyT8-BT-087",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 8) "Narciso Bassols"',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CECyT8-BG-088",
    {
        dependencia: 'Centro de Estudios Científicos y Tecnológicos (CECYT 8) "Narciso Bassols"',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CET1-BT-010",
    {
        dependencia: 'Centro de Estudios Tecnológicos (CET 1) "Walter Cross Buchanan"',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CET1-BG-011",
    {
        dependencia: 'Centro de Estudios Tecnológicos (CET 1) "Walter Cross Buchanan"',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CET1-FV-096",
    {
        dependencia: 'Centro de Estudios Tecnológicos (CET 1) "Walter Cross Buchanan"',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "CIITA-Puebla-BG-114",
    {
        dependencia: 'Centro de Innovación e Integración de Tecnologías Avanzadas (CIITA), Unidad Puebla',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CIITA-Puebla-BT-115",
    {
        dependencia: 'Centro de Innovación e Integración de Tecnologías Avanzadas (CIITA), Unidad Puebla',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CIITA-Puebla-FV-116",
    {
        dependencia: 'Centro de Innovación e Integración de Tecnologías Avanzadas (CIITA), Unidad Puebla',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "CIBA-Tlaxcala-BT-166",
    {
        dependencia: 'Centro de Investigación en Biotecnología Aplicada, IPN-tlaxcala (CIBA)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CIBA-Tlaxcala-BG-167",
    {
        dependencia: 'Centro de Investigación en Biotecnología Aplicada, IPN-tlaxcala (CIBA)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CICATA-Altamira-BT-057",
    {
        dependencia: 'Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Altamira',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CICATA-Altamira-BG-058",
    {
        dependencia: 'Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Altamira',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CICATA-Altamira-FV-177",
    {
        dependencia: 'Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Altamira',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "CICATA-Legaria-BG-077",
    {
        dependencia: 'Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Legaría',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CICATA-Legaria-BT-078",
    {
        dependencia: 'Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Legaría',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CICATA-Morelos-BT-099",
    {
        dependencia: 'Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Morelos',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CICATA-Morelos-BG-196",
    {
        dependencia: 'Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Morelos',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CICATA-Queretaro-FV-187",
    {
        dependencia: 'Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Querétaro',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "CICATA-Queretaro-BG-188",
    {
        dependencia: 'Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Querétaro',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CICATA-Queretaro-BT-189",
    {
        dependencia: 'Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Querétaro',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CIC-BT-025",
    {
        dependencia: 'Centro de Investigación en Computación (CIC)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CIC-BG-127",
    {
        dependencia: 'Centro de Investigación en Computación (CIC)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CITEDI-BG-065",
    {
        dependencia: 'Centro de Investigación y Desarrollo de Tecnología Digital (CITEDI)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CITEDI-BT-076",
    {
        dependencia: 'Centro de Investigación y Desarrollo de Tecnología Digital (CITEDI)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CENLEX-SantoTomas-BT-194",
    {
        dependencia: 'Centro de Lenguas Extranjeras (CENLEX), Unidad Santo Tomás',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CENLEX-SantoTomas-BG-200",
    {
        dependencia: 'Centro de Lenguas Extranjeras (CENLEX), Unidad Santo Tomás',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CENLEX-Zacatenco-BG-032",
    {
        dependencia: 'Centro de Lenguas Extranjeras (CENLEX), Unidad Zacatenco',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CENLEX-Zacatenco-BT-038",
    {
        dependencia: 'Centro de Lenguas Extranjeras (CENLEX), Unidad Zacatenco',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CNMN-BG-041",
    {
        dependencia: 'Centro de Nanociencia y Micro-nanotecnología (CNMN)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CNMN-BT-132",
    {
        dependencia: 'Centro de Nanociencia y Micro-nanotecnología (CNMN)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CNMN-FV-147",
    {
        dependencia: 'Centro de Nanociencia y Micro-nanotecnología (CNMN)',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "CVDR-Campeche-BT-153",
    {
        dependencia: 'Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Campeche',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CVDR-Campeche-BG-184",
    {
        dependencia: 'Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Campeche',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CVDR-Cancun-BT-212",
    {
        dependencia: 'Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Cancún',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CVDR-Cancun-BG-236",
    {
        dependencia: 'Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Cancún',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CVDR-Culiacan-BT-148",
    {
        dependencia: 'Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Culiacán',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CVDR-Mazatlan-BG-152",
    {
        dependencia: 'Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Mazatlán',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CVDR-Mazatlan-FV-157",
    {
        dependencia: 'Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Mazatlán',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "CVDR-Mazatlan-BT-208",
    {
        dependencia: 'Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Mazatlán',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CVDR-Oaxaca-BG-154",
    {
        dependencia: 'Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Oaxaca',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CVDR-Oaxaca-BT-159",
    {
        dependencia: 'Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Oaxaca',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CVDR-Oaxaca-FV-164",
    {
        dependencia: 'Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Oaxaca',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "CICS-MilpaAlta-BT-060",
    {
        dependencia: 'Centro Interdisciplinario de Ciencias de la Salud, Unidad Milpa Alta (CICS UMA)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CICS-MilpaAlta-BG-110",
    {
        dependencia: 'Centro Interdisciplinario de Ciencias de la Salud, Unidad Milpa Alta (CICS UMA)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CICS-MilpaAlta-FV-165",
    {
        dependencia: 'Centro Interdisciplinario de Ciencias de la Salud, Unidad Milpa Alta (CICS UMA)',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "CICS-SantoTomas-BT-021",
    {
        dependencia: 'Centro Interdisciplinario de Ciencias de la Salud, Unidad Santo Tomás (CICS UST)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CICS-SantoTomas-BG-143",
    {
        dependencia: 'Centro Interdisciplinario de Ciencias de la Salud, Unidad Santo Tomás (CICS UST)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CICIMAR-BG-046",
    {
        dependencia: 'Centro Interdisciplinario de Ciencias Marinas (CICIMAR)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CICIMAR-BT-122",
    {
        dependencia: 'Centro Interdisciplinario de Ciencias Marinas (CICIMAR)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CICIMAR-FV-156",
    {
        dependencia: 'Centro Interdisciplinario de Ciencias Marinas (CICIMAR)',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "CIIDIR-Durango-BT-150",
    {
        dependencia: 'Centro Interdisciplinario de Investigación para el Desarrollo Integral Regional (CIIDIR), Unidad Durango',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CIIDIR-Durango-BG-151",
    {
        dependencia: 'Centro Interdisciplinario de Investigación para el Desarrollo Integral Regional (CIIDIR), Unidad Durango',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CIIDIR-Michoacan-BT-100",
    {
        dependencia: 'Centro Interdisciplinario de Investigación para El Desarrollo Integral Regional (CIIDIR), Unidad Michoacán',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CIIDIR-Oaxaca-BG-079",
    {
        dependencia: 'Centro Interdisciplinario de Investigación para el Desarrollo Integral Regional (CIIDIR), Unidad Oaxaca',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CIIDIR-Oaxaca-BT-080",
    {
        dependencia: 'Centro Interdisciplinario de Investigación para el Desarrollo Integral Regional (CIIDIR), Unidad Oaxaca',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CIIEMAD-BT-009",
    {
        dependencia: 'Centro Interdisciplinario de Investigación y Estudios Sobre Medio Ambiente y Desarrollo (CIIEMAD)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CIIEMAD-BG-090",
    {
        dependencia: 'Centro Interdisciplinario de Investigación y Estudios Sobre Medio Ambiente y Desarrollo (CIIEMAD)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CMP+L-BT-186",
    {
        dependencia: 'Centro Mexicano para la Producción Más Limpia (CMP+L)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CMP+L-BG-191",
    {
        dependencia: 'Centro Mexicano para la Producción Más Limpia (CMP+L)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CII-BG-133",
    {
        dependencia: 'Coordinación de Imagen Institucional',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "CGPII-BT-130",
    {
        dependencia: 'Coordinación General de Planeación E Información Institucional',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "CGPII-BG-131",
    {
        dependencia: 'Coordinación General de Planeación E Información Institucional',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "DDP-BT-102",
    {
        dependencia: 'Defensoría de los Derechos Politécnicos',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DDP-BG-103",
    {
        dependencia: 'Defensoría de los Derechos Politécnicos',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "DBP-BG-198",
    {
        dependencia: 'Dirección de Bibliotecas y Publicaciones',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "DBP-BT-199",
    {
        dependencia: 'Dirección de Bibliotecas y Publicaciones',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DCH-BT-119",
    {
        dependencia: 'Dirección de Capital Humano',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DCC-BT-170",
    {
        dependencia: 'Dirección de Cómputo y Comunicaciones',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DCC-BG-171",
    {
        dependencia: 'Dirección de Cómputo y Comunicaciones',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "DDC-BG-216",
    {
        dependencia: 'Dirección de Difusión Cultural',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "DDC-BT-217",
    {
        dependencia: 'Dirección de Difusión Cultural',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DDCyT-BG-066",
    {
        dependencia: 'Dirección de Difusión de Ciencia y Tecnología',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "DDCyT-BT-179",
    {
        dependencia: 'Dirección de Difusión de Ciencia y Tecnología',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DDCyT-FV-195",
    {
        dependencia: 'Dirección de Difusión de Ciencia y Tecnología',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "DIEMS-BT-128",
    {
        dependencia: 'Dirección de Educación Media Superior',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DIEMS-FV-129",
    {
        dependencia: 'Dirección de Educación Media Superior',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "DES-BG-029",
    {
        dependencia: 'Dirección de Educación Superior',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "DES-BT-047",
    {
        dependencia: 'Dirección de Educación Superior',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DES-FV-136",
    {
        dependencia: 'Dirección de Educación Superior',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "DEV-BT-206",
    {
        dependencia: 'Dirección de Educación Virtual',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DESS-BT-192",
    {
        dependencia: 'Dirección de Egresados y Servicio Social',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DESS-BG-193",
    {
        dependencia: 'Dirección de Egresados y Servicio Social',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "DESS-FV-213",
    {
        dependencia: 'Dirección de Egresados y Servicio Social',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "DFIE-BT-030",
    {
        dependencia: 'Dirección de Formación e Innovación Educativa',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DFIE-BG-033",
    {
        dependencia: 'Dirección de Formación e Innovación Educativa',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "DFLE-BT-105",
    {
        dependencia: 'Dirección de Formación en Lenguas Extranjeras',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DFLE-BG-106",
    {
        dependencia: 'Dirección de Formación en Lenguas Extranjeras',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "DFLE-FV-145",
    {
        dependencia: 'Dirección de Formación en Lenguas Extranjeras',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "DIET-BT-234",
    {
        dependencia: 'Dirección de Incubación de Empresas Tecnológicas',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DII-BT-095",
    {
        dependencia: 'Dirección de Información Institucional',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DPO-BT-210",
    {
        dependencia: 'Dirección de Planeación y Organización',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DRMI-BG-062",
    {
        dependencia: 'Dirección de Recursos Materiales E Infraestructura',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "DRMI-BT-063",
    {
        dependencia: 'Dirección de Recursos Materiales E Infraestructura',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DRI-BT-117",
    {
        dependencia: 'Dirección de Relaciones Internacionales',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DVDR-BT-180",
    {
        dependencia: 'Dirección de Vinculación y Desarrollo Regional',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "DVDR-BG-181",
    {
        dependencia: 'Dirección de Vinculación y Desarrollo Regional',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "DVDR-FV-182",
    {
        dependencia: 'Dirección de Vinculación y Desarrollo Regional',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "DG-BG-107",
    {
        dependencia: 'Dirección General',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "DG-BT-108",
    {
        dependencia: 'Dirección General',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ENBA-BG-020",
    {
        dependencia: 'Escuela Nacional de Biblioteconomía y Archivonomía (ENBA)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ENBA-BT-044",
    {
        dependencia: 'Escuela Nacional de Biblioteconomía y Archivonomía (ENBA)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ENCB-BG-064",
    {
        dependencia: 'Escuela Nacional de Ciencias Biológicas (ENCB)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ENCB-BT-068",
    {
        dependencia: 'Escuela Nacional de Ciencias Biológicas (ENCB)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ENMH-BG-028",
    {
        dependencia: 'Escuela Nacional de Medicina y Homeopatía (ENMH)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ENMH-BT-094",
    {
        dependencia: 'Escuela Nacional de Medicina y Homeopatía (ENMH)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ENMH-FV-137",
    {
        dependencia: 'Escuela Nacional de Medicina y Homeopatía (ENMH)',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "ESCA-SantoTomas-BT-039",
    {
        dependencia: 'Escuela Superior de Comercio y Administración (ESCA), Unidad Santo Tomás',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESCA-SantoTomas-BG-138",
    {
        dependencia: 'Escuela Superior de Comercio y Administración (ESCA), Unidad Santo Tomás',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESCA-Tepepan-BG-034",
    {
        dependencia: 'Escuela Superior de Comercio y Administración (ESCA), Unidad Tepepan',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESCA-Tepepan-BT-035",
    {
        dependencia: 'Escuela Superior de Comercio y Administración (ESCA), Unidad Tepepan',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESCA-Tepepan-FV-146",
    {
        dependencia: 'Escuela Superior de Comercio y Administración (ESCA), Unidad Tepepan',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "ESCOM-BT-097",
    {
        dependencia: 'Escuela Superior de Cómputo (ESCOM)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESCOM-BG-203",
    {
        dependencia: 'Escuela Superior de Cómputo (ESCOM)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESE-BT-084",
    {
        dependencia: 'Escuela Superior de Economía (ESE)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESE-BG-169",
    {
        dependencia: 'Escuela Superior de Economía (ESE)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESEO-BT-037",
    {
        dependencia: 'Escuela Superior de Enfermería y Obstetricia (ESEO)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESEO-BG-067",
    {
        dependencia: 'Escuela Superior de Enfermería y Obstetricia (ESEO)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESFM-BT-023",
    {
        dependencia: 'Escuela Superior de Física y Matemáticas (ESFM)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESFM-BG-120",
    {
        dependencia: 'Escuela Superior de Física y Matemáticas (ESFM)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESIME-Azcapotzalco-BG-082",
    {
        dependencia: 'Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Azcapotzalco',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESIME-Azcapotzalco-BT-101",
    {
        dependencia: 'Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Azcapotzalco',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESIME-Culhuacan-BT-019",
    {
        dependencia: 'Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Culhuacán',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESIME-Culhuacan-BG-049",
    {
        dependencia: 'Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Culhuacán',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESIME-Culhuacan-FV-112",
    {
        dependencia: 'Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Culhuacán',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "ESIME-Ticoman-BG-050",
    {
        dependencia: 'Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Ticomán',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESIME-Ticoman-BT-158",
    {
        dependencia: 'Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Ticomán',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESIME-Ticoman-FV-161",
    {
        dependencia: 'Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Ticomán',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "ESIME-Zacatenco-BT-013",
    {
        dependencia: 'Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Zacatenco',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESIME-Zacatenco-BG-014",
    {
        dependencia: 'Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Zacatenco',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESIME-Zacatenco-FV-104",
    {
        dependencia: 'Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Zacatenco',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "ESIQIE-BT-048",
    {
        dependencia: 'Escuela Superior de Ingeniería Química E Industrias Extractivas (ESIQIE)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESIQIE-BG-081",
    {
        dependencia: 'Escuela Superior de Ingeniería Química E Industrias Extractivas (ESIQIE)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESIT-BT-059",
    {
        dependencia: 'Escuela Superior de Ingeniería Textil (ESIT)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESIT-BG-185",
    {
        dependencia: 'Escuela Superior de Ingeniería Textil (ESIT)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESIA-Tecamachalco-BG-071",
    {
        dependencia: 'Escuela Superior de Ingeniería y Arquitectura (ESIA), Unidad Tecamachalco',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESIA-Ticoman-BG-051",
    {
        dependencia: 'Escuela Superior de Ingeniería y Arquitectura (ESIA), Unidad Ticomán',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESIA-Ticoman-BT-052",
    {
        dependencia: 'Escuela Superior de Ingeniería y Arquitectura (ESIA), Unidad Ticomán',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESIA-Ticoman-FV-160",
    {
        dependencia: 'Escuela Superior de Ingeniería y Arquitectura (ESIA), Unidad Ticomán',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "ESIA-Zacatenco-BT-069",
    {
        dependencia: 'Escuela Superior de Ingeniería y Arquitectura (ESIA), Unidad Zacatenco',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESIA-Zacatenco-FV-155",
    {
        dependencia: 'Escuela Superior de Ingeniería y Arquitectura (ESIA), Unidad Zacatenco',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "ESM-BT-022",
    {
        dependencia: 'Escuela Superior de Medicina (ESM)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "ESM-BG-109",
    {
        dependencia: 'Escuela Superior de Medicina (ESM)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "ESM-FV-121",
    {
        dependencia: 'Escuela Superior de Medicina (ESM)',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "EST-BG-016",
    {
        dependencia: 'Escuela Superior de Turismo (EST)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "EST-BT-207",
    {
        dependencia: 'Escuela Superior de Turismo (EST)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "SA-BG-031",
    {
        dependencia: 'Secretaría Académica',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "SA-BT-040",
    {
        dependencia: 'Secretaría Académica',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "SA-FV-113",
    {
        dependencia: 'Secretaría Académica',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "SIIS-BG-197",
    {
        dependencia: 'Secretaría de Innovación E Integración Social',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "SIP-BG-173",
    {
        dependencia: 'Secretaría de Investigación y Posgrado',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "SIP-BT-174",
    {
        dependencia: 'Secretaría de Investigación y Posgrado',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "SIP-FV-175",
    {
        dependencia: 'Secretaría de Investigación y Posgrado',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "SG-BG-190",
    {
        dependencia: 'Secretaría General',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "SG-BT-211",
    {
        dependencia: 'Secretaría General',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "UPGPG-BT-218",
    {
        dependencia: 'Unidad Politécnica de Gestión con Perspectiva de Género (UPGPG)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "UPGPG-BG-219",
    {
        dependencia: 'Unidad Politécnica de Gestión con Perspectiva de Género (UPGPG)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "UPIBI-BG-053",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Biotecnología (UPIBI)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "UPIBI-BT-072",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Biotecnología (UPIBI)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "UPIBI-FV-168",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Biotecnología (UPIBI)',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "UPIEM-BT-045",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Energía y Movilidad (UPIEM)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "UPIEM-BG-083",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Energía y Movilidad (UPIEM)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "UPIEM-FV-178",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Energía y Movilidad (UPIEM)',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "UPIICSA-BT-015",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería y Ciencias Sociales y Administrativas (UPIICSA)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "UPIICSA-BG-054",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería y Ciencias Sociales y Administrativas (UPIICSA)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "UPIICSA-FV-140",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería y Ciencias Sociales y Administrativas (UPIICSA)',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "UPIIAP-Puebla-BT-220",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus "Alejo Peralta" Puebla (UPIIAP)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "UPIIAP-Puebla-BG-223",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus "Alejo Peralta" Puebla (UPIIAP)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "UPIIAP-Puebla-FV-225",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus "Alejo Peralta" Puebla (UPIIAP)',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "UPIIG-Guanajuato-BG-085",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus Guanajuato (UPIIG)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "UPIIG-Guanajuato-BT-086",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus Guanajuato (UPIIG)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "UPIIH-Hidalgo-BG-036",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus Hidalgo (UPIIH)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "UPIIH-Hidalgo-BT-043",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus Hidalgo (UPIIH)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "UPIIH-Hidalgo-FV-149",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus Hidalgo (UPIIH)',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "UPIIP-Palenque-BG-027",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus Palenque (UPIIP)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "UPIIP-Palenque-BT-042",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus Palenque (UPIIP)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "UPIIP-Palenque-FV-144",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus Palenque (UPIIP)',
        tipoDeBien: "Flota Vehicular"
    }
],
[
    "UPIIT-Tlaxcala-BG-089",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus Tlaxcala (UPIIT)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "UPIIT-Tlaxcala-BT-222",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus Tlaxcala (UPIIT)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "UPIIZ-Zacatecas-BT-111",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus Zacatecas (UPIIZ)',
        tipoDeBien: "Bienes Tics"
    }
],
[
    "UPIIZ-Zacatecas-BG-118",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus Zacatecas (UPIIZ)',
        tipoDeBien: "Equipamento General (Capitulo 5000)"
    }
],
[
    "UPIIZ-Zacatecas-FV-183",
    {
        dependencia: 'Unidad Profesional Interdisciplinaria de Ingeniería, Campus Zacatecas (UPIIZ)',
        tipoDeBien: "Flota Vehicular"
    }
],
["CII-BT-237",{"dependencia":"Coordinación de Imagen Institucional","tipoDeBien":"Bienes Tics"}],
["CII-FV-238",{"dependencia":"Coordinación de Imagen Institucional","tipoDeBien":"Flota Vehicular"}],
["CGPII-FV-239",{"dependencia":"Coordinación General de Planeación E Información Institucional","tipoDeBien":"Flota Vehicular"}],
["DG-FV-240",{"dependencia":"Dirección General","tipoDeBien":"Flota Vehicular"}],
["OAG-BG-241",{"dependencia":"Oficina del Abogado General","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["OAG-BT-242",{"dependencia":"Oficina del Abogado General","tipoDeBien":"Bienes Tics"}],
["OAG-FV-243",{"dependencia":"Oficina del Abogado General","tipoDeBien":"Flota Vehicular"}],
["SAD-BG-244",{"dependencia":"Secretaría de Administración","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["SAD-BT-245",{"dependencia":"Secretaría de Administración","tipoDeBien":"Bienes Tics"}],
["SAD-FV-246",{"dependencia":"Secretaría de Administración","tipoDeBien":"Flota Vehicular"}],
["CENAC-BG-247",{"dependencia":"Centro Nacional de Cálculo (CENAC)","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CENAC-BT-248",{"dependencia":"Centro Nacional de Cálculo (CENAC)","tipoDeBien":"Bienes Tics"}],
["CENAC-FV-249",{"dependencia":"Centro Nacional de Cálculo (CENAC)","tipoDeBien":"Flota Vehicular"}],
["SIIS-BT-250",{"dependencia":"Secretaría de Innovación E Integración Social","tipoDeBien":"Bienes Tics"}],
["SIIS-FV-251",{"dependencia":"Secretaría de Innovación E Integración Social","tipoDeBien":"Flota Vehicular"}],
["SSE-BG-252",{"dependencia":"Secretaría de Servicios Educativos","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["SSE-BT-253",{"dependencia":"Secretaría de Servicios Educativos","tipoDeBien":"Bienes Tics"}],
["SSE-FV-254",{"dependencia":"Secretaría de Servicios Educativos","tipoDeBien":"Flota Vehicular"}],
["SG-FV-255",{"dependencia":"Secretaría General","tipoDeBien":"Flota Vehicular"}],
["DII-BG-256",{"dependencia":"Dirección de Información Institucional","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DII-FV-257",{"dependencia":"Dirección de Información Institucional","tipoDeBien":"Flota Vehicular"}],
["DPO-BG-258",{"dependencia":"Dirección de Planeación y Organización","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DPO-FV-259",{"dependencia":"Dirección de Planeación y Organización","tipoDeBien":"Flota Vehicular"}],
["CPS-BG-260",{"dependencia":"Coordinación Politécnica para la Sustentabilidad","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CPS-BT-261",{"dependencia":"Coordinación Politécnica para la Sustentabilidad","tipoDeBien":"Bienes Tics"}],
["CPS-FV-262",{"dependencia":"Coordinación Politécnica para la Sustentabilidad","tipoDeBien":"Flota Vehicular"}],
["DAJ-BT-263",{"dependencia":"Dirección de Asuntos Jurídicos","tipoDeBien":"Bienes Tics"}],
["DAJ-FV-264",{"dependencia":"Dirección de Asuntos Jurídicos","tipoDeBien":"Flota Vehicular"}],
["DCTR-BG-265",{"dependencia":"Dirección de Convenios y Trámite Registral","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DCTR-BT-266",{"dependencia":"Dirección de Convenios y Trámite Registral","tipoDeBien":"Bienes Tics"}],
["DCTR-FV-267",{"dependencia":"Dirección de Convenios y Trámite Registral","tipoDeBien":"Flota Vehicular"}],
["DLCT-BG-268",{"dependencia":"Dirección de Legislación, Consulta y Transparencia","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DLCT-BT-269",{"dependencia":"Dirección de Legislación, Consulta y Transparencia","tipoDeBien":"Bienes Tics"}],
["DLCT-FV-270",{"dependencia":"Dirección de Legislación, Consulta y Transparencia","tipoDeBien":"Flota Vehicular"}],
["CECyT1-BG-271",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 1) “Gonzalo Vázquez Vela”","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CECyT1-BT-272",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 1) “Gonzalo Vázquez Vela”","tipoDeBien":"Bienes Tics"}],
["CECyT1-FV-273",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 1) “Gonzalo Vázquez Vela”","tipoDeBien":"Flota Vehicular"}],
["CECyT2-FV-274",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 2) \"Miguel Bernard\"","tipoDeBien":"Flota Vehicular"}],
["CECyT5-BG-275",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 5) “Benito Juárez”","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CECyT5-BT-276",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 5) “Benito Juárez”","tipoDeBien":"Bienes Tics"}],
["CECyT5-FV-277",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 5) “Benito Juárez”","tipoDeBien":"Flota Vehicular"}],
["CECyT6-BG-278",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 6) “Miguel Othón De Mendizábal”","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CECyT6-BT-279",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 6) “Miguel Othón De Mendizábal”","tipoDeBien":"Bienes Tics"}],
["CECyT6-FV-280",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 6) “Miguel Othón De Mendizábal”","tipoDeBien":"Flota Vehicular"}],
["CECyT7-BT-281",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 7) \"Cuauhtémoc\"","tipoDeBien":"Bienes Tics"}],
["CECyT7-FV-282",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 7) \"Cuauhtémoc\"","tipoDeBien":"Flota Vehicular"}],
["CECyT8-FV-283",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 8) \"Narciso Bassols\"","tipoDeBien":"Flota Vehicular"}],
["CECyT9-BG-284",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 9) “Juan De Dios Bátiz”","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CECyT9-BT-285",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 9) “Juan De Dios Bátiz”","tipoDeBien":"Bienes Tics"}],
["CECyT9-FV-286",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 9) “Juan De Dios Bátiz”","tipoDeBien":"Flota Vehicular"}],
["CECyT10-FV-287",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 10) \"Carlos Vallejo Márquez\"","tipoDeBien":"Flota Vehicular"}],
["CECyT11-BG-288",{"dependencia":"Centro de Estudios Cientificos y Tecnológicos (CECYT 11) \"Wilfrido Massieu\"","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CECyT11-FV-289",{"dependencia":"Centro de Estudios Cientificos y Tecnológicos (CECYT 11) \"Wilfrido Massieu\"","tipoDeBien":"Flota Vehicular"}],
["CECyT12-FV-290",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 12) \"José María Morelos\"","tipoDeBien":"Flota Vehicular"}],
["CECyT13-BT-291",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 13) \"Ricardo Flores Magón\"","tipoDeBien":"Bienes Tics"}],
["CECyT13-FV-292",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 13) \"Ricardo Flores Magón\"","tipoDeBien":"Flota Vehicular"}],
["CECyT14-BG-293",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 14) “Luis Enrique Erro”","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CECyT14-BT-294",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 14) “Luis Enrique Erro”","tipoDeBien":"Bienes Tics"}],
["CECyT14-FV-295",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 14) “Luis Enrique Erro”","tipoDeBien":"Flota Vehicular"}],
["CECyT15-BG-296",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 15) \"Diódoro Antúnez Echegaray\"","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CECyT15-FV-297",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 15) \"Diódoro Antúnez Echegaray\"","tipoDeBien":"Flota Vehicular"}],
["CECyT16-BG-298",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 16) “Hidalgo”","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CECyT16-BT-299",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 16) “Hidalgo”","tipoDeBien":"Bienes Tics"}],
["CECyT16-FV-300",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 16) “Hidalgo”","tipoDeBien":"Flota Vehicular"}],
["CECyT17-BG-301",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECyT 17) \"León, Guanajuato\"","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CECyT17-FV-302",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECyT 17) \"León, Guanajuato\"","tipoDeBien":"Flota Vehicular"}],
["CECyT20-FV-303",{"dependencia":"Centro de Estudios Científicos y Tecnológicos (CECYT 20) \"Natalia Serdán Alatriste\"","tipoDeBien":"Flota Vehicular"}],
["ESIME-Azcapotzalco-FV-304",{"dependencia":"Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Azcapotzalco","tipoDeBien":"Flota Vehicular"}],
["ESIA-Tecamachalco-FV-305",{"dependencia":"Escuela Superior de Ingeniería y Arquitectura (ESIA), Unidad Tecamachalco","tipoDeBien":"Flota Vehicular"}],
["ESIT-FV-306",{"dependencia":"Escuela Superior de Ingeniería Textil (ESIT)","tipoDeBien":"Flota Vehicular"}],
// ["ESIQIE-BG-307",{"dependencia":"Escuela Superior de Ingeniería Química E Industrias Extractivas (ESIQIE)","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
// ["ESIQIE-BT-308",{"dependencia":"Escuela Superior de Ingeniería Química E Industrias Extractivas (ESIQIE)","tipoDeBien":"Bienes Tics"}],
["ESIQIE-FV-309",{"dependencia":"Escuela Superior de Ingeniería Química E Industrias Extractivas (ESIQIE)","tipoDeBien":"Flota Vehicular"}],
["ESFM-FV-310",{"dependencia":"Escuela Superior de Física y Matemáticas (ESFM)","tipoDeBien":"Flota Vehicular"}],
["ESCOM-FV-311",{"dependencia":"Escuela Superior de Cómputo (ESCOM)","tipoDeBien":"Flota Vehicular"}],
["ENCB-FV-312",{"dependencia":"Escuela Nacional de Ciencias Biológicas (ENCB)","tipoDeBien":"Flota Vehicular"}],
["ESEO-FV-313",{"dependencia":"Escuela Superior de Enfermería y Obstetricia (ESEO)","tipoDeBien":"Flota Vehicular"}],
["CICS-SantoTomas-FV-314",{"dependencia":"Centro Interdisciplinario de Ciencias de la Salud, Unidad Santo Tomás (CICS UST)","tipoDeBien":"Flota Vehicular"}],
["ESCA-SantoTomas-FV-315",{"dependencia":"Escuela Superior de Comercio y Administración (ESCA), Unidad Santo Tomás","tipoDeBien":"Flota Vehicular"}],
["ESE-FV-316",{"dependencia":"Escuela Superior de Economía (ESE)","tipoDeBien":"Flota Vehicular"}],
["EST-FV-317",{"dependencia":"Escuela Superior de Turismo (EST)","tipoDeBien":"Flota Vehicular"}],
["ENBA-FV-318",{"dependencia":"Escuela Nacional de Biblioteconomía y Archivonomía (ENBA)","tipoDeBien":"Flota Vehicular"}],
["UPIITA-BG-319",{"dependencia":"Unidad Profesional Interdisciplinaria de Ingeniería y Tecnologías Avanzadas (UPIITA)","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["UPIITA-BT-320",{"dependencia":"Unidad Profesional Interdisciplinaria de Ingeniería y Tecnologías Avanzadas (UPIITA)","tipoDeBien":"Bienes Tics"}],
["UPIITA-FV-321",{"dependencia":"Unidad Profesional Interdisciplinaria de Ingeniería y Tecnologías Avanzadas (UPIITA)","tipoDeBien":"Flota Vehicular"}],
["UPIIG-Guanajuato-FV-322",{"dependencia":"Unidad Profesional Interdisciplinaria de Ingeniería, Campus Guanajuato (UPIIG)","tipoDeBien":"Flota Vehicular"}],
["UPIIC-Coahuila-BG-323",{"dependencia":"Unidad Profesional Interdisciplinaria de Ingeniería, Campus Coahuila (UPIIC)","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["UPIIC-Coahuila-BT-324",{"dependencia":"Unidad Profesional Interdisciplinaria de Ingeniería, Campus Coahuila (UPIIC)","tipoDeBien":"Bienes Tics"}],
["UPIIC-Coahuila-FV-325",{"dependencia":"Unidad Profesional Interdisciplinaria de Ingeniería, Campus Coahuila (UPIIC)","tipoDeBien":"Flota Vehicular"}],
["UPIIT-Tlaxcala-FV-326",{"dependencia":"Unidad Profesional Interdisciplinaria de Ingeniería, Campus Tlaxcala (UPIIT)","tipoDeBien":"Flota Vehicular"}],
["CENLEX-Zacatenco-FV-327",{"dependencia":"Centro de Lenguas Extranjeras (CENLEX), Unidad Zacatenco","tipoDeBien":"Flota Vehicular"}],
["CENLEX-SantoTomas-FV-328",{"dependencia":"Centro de Lenguas Extranjeras (CENLEX), Unidad Santo Tomás","tipoDeBien":"Flota Vehicular"}],
["DEV-BG-329",{"dependencia":"Dirección de Educación Virtual","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DEV-FV-330",{"dependencia":"Dirección de Educación Virtual","tipoDeBien":"Flota Vehicular"}],
["DFIE-FV-331",{"dependencia":"Dirección de Formación e Innovación Educativa","tipoDeBien":"Flota Vehicular"}],
["DIEMS-BG-332",{"dependencia":"Dirección de Educación Media Superior","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DCH-BG-333",{"dependencia":"Dirección de Capital Humano","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DCH-FV-334",{"dependencia":"Dirección de Capital Humano","tipoDeBien":"Flota Vehicular"}],
["DPP-BT-335",{"dependencia":"Dirección de Programación y Presupuesto","tipoDeBien":"Bienes Tics"}],
["DPP-FV-336",{"dependencia":"Dirección de Programación y Presupuesto","tipoDeBien":"Flota Vehicular"}],
["DRF-BG-337",{"dependencia":"Dirección de Recursos Financieros","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DRF-BT-338",{"dependencia":"Dirección de Recursos Financieros","tipoDeBien":"Bienes Tics"}],
["DRF-FV-339",{"dependencia":"Dirección de Recursos Financieros","tipoDeBien":"Flota Vehicular"}],
["DRMI-FV-340",{"dependencia":"Dirección de Recursos Materiales E Infraestructura","tipoDeBien":"Flota Vehicular"}],
["DSG-BG-341",{"dependencia":"Dirección de Servicios Generales","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DSG-BT-342",{"dependencia":"Dirección de Servicios Generales","tipoDeBien":"Bienes Tics"}],
["DSG-FV-343",{"dependencia":"Dirección de Servicios Generales","tipoDeBien":"Flota Vehicular"}],
["CCDI-BG-344",{"dependencia":"Coordinación de Centros de Desarrollo Infantil","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CCDI-BT-345",{"dependencia":"Coordinación de Centros de Desarrollo Infantil","tipoDeBien":"Bienes Tics"}],
["CCDI-FV-346",{"dependencia":"Coordinación de Centros de Desarrollo Infantil","tipoDeBien":"Flota Vehicular"}],
["DCC-FV-347",{"dependencia":"Dirección de Cómputo y Comunicaciones","tipoDeBien":"Flota Vehicular"}],
["DSI-BG-348",{"dependencia":"Dirección de sistemas informáticos","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DSI-BT-349",{"dependencia":"Dirección de sistemas informáticos","tipoDeBien":"Bienes Tics"}],
["DSI-FV-350",{"dependencia":"Dirección de sistemas informáticos","tipoDeBien":"Flota Vehicular"}],
["DRI-BG-351",{"dependencia":"Dirección de Relaciones Internacionales","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DRI-FV-352",{"dependencia":"Dirección de Relaciones Internacionales","tipoDeBien":"Flota Vehicular"}],
["DSETT-BG-353",{"dependencia":"Dirección de Servicios Empresariales y Transferencia Tecnológica","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DSETT-BT-354",{"dependencia":"Dirección de Servicios Empresariales y Transferencia Tecnológica","tipoDeBien":"Bienes Tics"}],
["DSETT-FV-355",{"dependencia":"Dirección de Servicios Empresariales y Transferencia Tecnológica","tipoDeBien":"Flota Vehicular"}],
["DIET-BG-356",{"dependencia":"Dirección de Incubación de Empresas Tecnológicas","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DIET-FV-357",{"dependencia":"Dirección de Incubación de Empresas Tecnológicas","tipoDeBien":"Flota Vehicular"}],
["DPITT-BG-358",{"dependencia":"Dirección de Prospectiva e Inteligencia Tecnológica Tecnópoli","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DPITT-BT-359",{"dependencia":"Dirección de Prospectiva e Inteligencia Tecnológica Tecnópoli","tipoDeBien":"Bienes Tics"}],
["DPITT-FV-360",{"dependencia":"Dirección de Prospectiva e Inteligencia Tecnológica Tecnópoli","tipoDeBien":"Flota Vehicular"}],
["CVDR-CajemeSonora-BG-361",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Cajeme -Sonora","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CVDR-CajemeSonora-BT-362",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Cajeme -Sonora","tipoDeBien":"Bienes Tics"}],
["CVDR-CajemeSonora-FV-363",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Cajeme -Sonora","tipoDeBien":"Flota Vehicular"}],
["CVDR-Campeche-FV-364",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Campeche","tipoDeBien":"Flota Vehicular"}],
["CVDR-Cancun-FV-365",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Cancún","tipoDeBien":"Flota Vehicular"}],
["CVDR-Culiacan-BG-366",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Culiacán","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CVDR-Culiacan-FV-367",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Culiacán","tipoDeBien":"Flota Vehicular"}],
["CVDR-Durango-BG-368",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Durango","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CVDR-Durango-BT-369",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Durango","tipoDeBien":"Bienes Tics"}],
["CVDR-Durango-FV-370",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Durango","tipoDeBien":"Flota Vehicular"}],
["CVDR-LosMochis-BG-371",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Los Mochis","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CVDR-LosMochis-BT-372",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Los Mochis","tipoDeBien":"Bienes Tics"}],
["CVDR-LosMochis-FV-373",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Los Mochis","tipoDeBien":"Flota Vehicular"}],
["CVDR-Morelia-BG-374",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Morelia","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CVDR-Morelia-BT-375",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Morelia","tipoDeBien":"Bienes Tics"}],
["CVDR-Morelia-FV-376",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Morelia","tipoDeBien":"Flota Vehicular"}],
["CVDR-Tampico-BG-377",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Tampico","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CVDR-Tampico-BT-378",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Tampico","tipoDeBien":"Bienes Tics"}],
["CVDR-Tampico-FV-379",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Tampico","tipoDeBien":"Flota Vehicular"}],
["CVDR-Tijuana-BG-380",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Tijuana","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CVDR-Tijuana-BT-381",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Tijuana","tipoDeBien":"Bienes Tics"}],
["CVDR-Tijuana-FV-382",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Tijuana","tipoDeBien":"Flota Vehicular"}],
["CVDR-Tlaxcala-BG-383",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Tlaxcala","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CVDR-Tlaxcala-BT-384",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Tlaxcala","tipoDeBien":"Bienes Tics"}],
["CVDR-Tlaxcala-FV-385",{"dependencia":"Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Tlaxcala","tipoDeBien":"Flota Vehicular"}],
["CIITA-CiudadJuarez-BG-386",{"dependencia":"Centro de Innovación e Integración de Tecnologías Avanzadas (CIITA), Unidad Cuidad Juárez, Chihuahua","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CIITA-CiudadJuarez-BT-387",{"dependencia":"Centro de Innovación e Integración de Tecnologías Avanzadas (CIITA), Unidad Cuidad Juárez, Chihuahua","tipoDeBien":"Bienes Tics"}],
["CIITA-CiudadJuarez-FV-388",{"dependencia":"Centro de Innovación e Integración de Tecnologías Avanzadas (CIITA), Unidad Cuidad Juárez, Chihuahua","tipoDeBien":"Flota Vehicular"}],
["CIITA-Papantla-BG-389",{"dependencia":"Centro de Innovación e Integración de Tecnologías Avanzadas (CIITA), Unidad Papantla, Veracruz","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CIITA-Papantla-BT-390",{"dependencia":"Centro de Innovación e Integración de Tecnologías Avanzadas (CIITA), Unidad Papantla, Veracruz","tipoDeBien":"Bienes Tics"}],
["CIITA-Papantla-FV-391",{"dependencia":"Centro de Innovación e Integración de Tecnologías Avanzadas (CIITA), Unidad Papantla, Veracruz","tipoDeBien":"Flota Vehicular"}],
["DP-BG-392",{"dependencia":"Dirección de Posgrado","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DP-BT-393",{"dependencia":"Dirección de Posgrado","tipoDeBien":"Bienes Tics"}],
["DP-FV-394",{"dependencia":"Dirección de Posgrado","tipoDeBien":"Flota Vehicular"}],
["DI-BG-395",{"dependencia":"Dirección de Investigación","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DI-BT-396",{"dependencia":"Dirección de Investigación","tipoDeBien":"Bienes Tics"}],
["DI-FV-397",{"dependencia":"Dirección de Investigación","tipoDeBien":"Flota Vehicular"}],
["CIIEMAD-FV-398",{"dependencia":"Centro Interdisciplinario de Investigación y Estudios Sobre Medio Ambiente y Desarrollo (CIIEMAD)","tipoDeBien":"Flota Vehicular"}],
["CIIDIR-Durango-FV-399",{"dependencia":"Centro Interdisciplinario de Investigación para el Desarrollo Integral Regional (CIIDIR), Unidad Durango","tipoDeBien":"Flota Vehicular"}],
["CIIDIR-Sinaloa-BG-400",{"dependencia":"Centro Interdisciplinario de Investigación para el Desarrollo Integral Regional (CIIDIR), Unidad Sinaloa","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CIIDIR-Sinaloa-BT-401",{"dependencia":"Centro Interdisciplinario de Investigación para el Desarrollo Integral Regional (CIIDIR), Unidad Sinaloa","tipoDeBien":"Bienes Tics"}],
["CIIDIR-Sinaloa-FV-402",{"dependencia":"Centro Interdisciplinario de Investigación para el Desarrollo Integral Regional (CIIDIR), Unidad Sinaloa","tipoDeBien":"Flota Vehicular"}],
["CIIDIR-Michoacan-BG-403",{"dependencia":"Centro Interdisciplinario de Investigación para El Desarrollo Integral Regional (CIIDIR), Unidad Michoacán","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CIIDIR-Michoacan-FV-404",{"dependencia":"Centro Interdisciplinario de Investigación para El Desarrollo Integral Regional (CIIDIR), Unidad Michoacán","tipoDeBien":"Flota Vehicular"}],
["CIIDIR-Oaxaca-FV-405",{"dependencia":"Centro Interdisciplinario de Investigación para el Desarrollo Integral Regional (CIIDIR), Unidad Oaxaca","tipoDeBien":"Flota Vehicular"}],
["CEPROBI-FV-406",{"dependencia":"Centro de Desarrollo de Productos Bióticos (CEPROBI)","tipoDeBien":"Flota Vehicular"}],
["CBG-BG-407",{"dependencia":"Centro de Biotecnología Genómica (CBG)","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CBG-FV-408",{"dependencia":"Centro de Biotecnología Genómica (CBG)","tipoDeBien":"Flota Vehicular"}],
["CICATA-Legaria-FV-409",{"dependencia":"Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Legaría","tipoDeBien":"Flota Vehicular"}],
["CICATA-Morelos-FV-410",{"dependencia":"Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Morelos","tipoDeBien":"Flota Vehicular"}],
["CIC-FV-411",{"dependencia":"Centro de Investigación en Computación (CIC)","tipoDeBien":"Flota Vehicular"}],
["CITEDI-FV-412",{"dependencia":"Centro de Investigación y Desarrollo de Tecnología Digital (CITEDI)","tipoDeBien":"Flota Vehicular"}],
["CIECAS-FV-413",{"dependencia":"Centro de Investigaciones Económicas, Administrativas y Sociales (CIECAS)","tipoDeBien":"Flota Vehicular"}],
["CIBA-Tlaxcala-FV-414",{"dependencia":"Centro de Investigación en Biotecnología Aplicada, IPN-tlaxcala (CIBA)","tipoDeBien":"Flota Vehicular"}],
["CIDETEC-BG-415",{"dependencia":"Centro de Innovación y Desarrollo Tecnológico En Cómputo (CIDETEC)","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CIDETEC-BT-416",{"dependencia":"Centro de Innovación y Desarrollo Tecnológico En Cómputo (CIDETEC)","tipoDeBien":"Bienes Tics"}],
["CIDETEC-FV-417",{"dependencia":"Centro de Innovación y Desarrollo Tecnológico En Cómputo (CIDETEC)","tipoDeBien":"Flota Vehicular"}],
["CIITEC-BG-418",{"dependencia":"Centro de Investigación e Innovación Tecnológica (CIITEC)","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CIITEC-BT-419",{"dependencia":"Centro de Investigación e Innovación Tecnológica (CIITEC)","tipoDeBien":"Bienes Tics"}],
["CIITEC-FV-420",{"dependencia":"Centro de Investigación e Innovación Tecnológica (CIITEC)","tipoDeBien":"Flota Vehicular"}],
["CMP+L-FV-421",{"dependencia":"Centro Mexicano para la Producción Más Limpia (CMP+L)","tipoDeBien":"Flota Vehicular"}],
["CDA-BG-422",{"dependencia":"Centro de Desarrollo Aeroespacial (CDA)","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["CDA-BT-423",{"dependencia":"Centro de Desarrollo Aeroespacial (CDA)","tipoDeBien":"Bienes Tics"}],
["CDA-FV-424",{"dependencia":"Centro de Desarrollo Aeroespacial (CDA)","tipoDeBien":"Flota Vehicular"}],
["DAE-Escolar-BG-425",{"dependencia":"Dirección de Administración Escolar","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DAE-Escolar-BT-426",{"dependencia":"Dirección de Administración Escolar","tipoDeBien":"Bienes Tics"}],
["DAE-Escolar-FV-427",{"dependencia":"Dirección de Administración Escolar","tipoDeBien":"Flota Vehicular"}],
["DAE-BG-428",{"dependencia":"Dirección de Apoyo a Estudiantes","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DAE-BT-429",{"dependencia":"Dirección de Apoyo a Estudiantes","tipoDeBien":"Bienes Tics"}],
["DAE-FV-430",{"dependencia":"Dirección de Apoyo a Estudiantes","tipoDeBien":"Flota Vehicular"}],
["DDC-FV-431",{"dependencia":"Dirección de Difusión Cultural","tipoDeBien":"Flota Vehicular"}],
["DAD-BG-432",{"dependencia":"Dirección de Actividades Deportivas","tipoDeBien":"Equipamento General (Capitulo 5000)"}],
["DAD-BT-433",{"dependencia":"Dirección de Actividades Deportivas","tipoDeBien":"Bienes Tics"}],
["DAD-FV-434",{"dependencia":"Dirección de Actividades Deportivas","tipoDeBien":"Flota Vehicular"}],
["DBP-FV-435",{"dependencia":"Dirección de Bibliotecas y Publicaciones","tipoDeBien":"Flota Vehicular"}],
["UPGPG-FV-436",{"dependencia":"Unidad Politécnica de Gestión con Perspectiva de Género (UPGPG)","tipoDeBien":"Flota Vehicular"}],
["DDP-FV-437",{"dependencia":"Defensoría de los Derechos Politécnicos","tipoDeBien":"Flota Vehicular"}],
["CIECAS-BT-438",{"dependencia":"Centro de Investigaciones Económicas, Administrativas y Sociales (CIECAS)","tipoDeBien":"Bienes Tics"}],
["CIECAS-BG-439",{"dependencia":"Centro de Investigaciones Económicas, Administrativas y Sociales (CIECAS)","tipoDeBien":"Equipamento General (Capitulo 5000)"}]

]);


const mapaFolios = new Map(
  [...mapaFoliosSO].sort(([, a], [, b]) =>
    a.dependencia.localeCompare(b.dependencia, "es", {
      sensitivity: "base",
      numeric: true
    })
  )
);







const siglasDependencias = new Map([
    ["Dirección de Asuntos Jurídicos", "DAJ"],
    ["Dirección de Programación y Presupuesto", "DPP"],
    ["Escuela Superior de Ingeniería y Arquitectura (ESIA), Unidad Zacatenco", "ESIA-Zacatenco"],
    ['Centro de Estudios Científicos y Tecnológicos (CECyT 17) "León, Guanajuato"', "CECyT17"],
    ['Centro de Estudios Científicos y Tecnológicos (CECyT 19) "Leona Vicario"', "CECyT19"],
    ["Dirección de Apoyo a Estudiantes", "DAE"],
    ["Escuela Superior de Ingeniería y Arquitectura (ESIA), Unidad Tecamachalco", "ESIA-Tecamachalco"],
    ['Centro de Estudios Científicos y Tecnológicos (CECYT 10) "Carlos Vallejo Márquez"', "CECyT10"],
    ["Centro Interdisciplinario de Investigación y Estudios Sobre Medio Ambiente y Desarrollo (CIIEMAD)", "CIIEMAD"],
    ['Centro de Estudios Tecnológicos (CET 1) "Walter Cross Buchanan"', "CET1"],
    ["Unidad Profesional Interdisciplinaria en Ingeniería y Tecnologías Avanzadas (UPIITA)", "UPIITA"],
    ["Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Zacatenco", "ESIME-Zacatenco"],
    ["Unidad Profesional Interdisciplinaria de Ingeniería y Ciencias Sociales y Administrativas (UPIICSA)", "UPIICSA"],
    ["Escuela Superior de Turismo (EST)", "EST"],
    ["Centro de Investigaciones Económicas, Administrativas y Sociales (CIECAS)", "CIECAS"],
    ["Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Culhuacán", "ESIME-Culhuacan"],
    ["Escuela Nacional de Biblioteconomía y Archivonomía (ENBA)", "ENBA"],
    ["Centro Interdisciplinario de Ciencias de la Salud, Unidad Santo Tomás (CICS UST)", "CICS-SantoTomas"],
    ["Escuela Superior de Medicina (ESM)", "ESM"],
    ["Escuela Superior de Física y Matemáticas (ESFM)", "ESFM"],
    ['Centro de Estudios Científicos y Tecnológicos (CECYT 12) "José María Morelos"', "CECyT12"],
    ["Centro de Investigación en Computación (CIC)", "CIC"],
    ["Unidad Profesional Interdisciplinaria de Ingeniería, Campus Palenque (UPIIP)", "UPIIP-Palenque"],
    ["Escuela Nacional de Medicina y Homeopatía (ENMH)", "ENMH"],
    ["Dirección de Educación Superior", "DES"],
    ["Dirección de Formación e Innovación Educativa", "DFIE"],
    ["Secretaría Académica", "SA"],
    ["Centro de Lenguas Extranjeras (CENLEX), Unidad Zacatenco", "CENLEX-Zacatenco"],
    ["Escuela Superior de Comercio y Administración (ESCA), Unidad Tepepan", "ESCA-Tepepan"],
    ["Unidad Profesional Interdisciplinaria de Ingeniería, Campus Hidalgo (UPIIH)", "UPIIH-Hidalgo"],
    ["Escuela Superior de Enfermería y Obstetricia (ESEO)", "ESEO"],
    ["Escuela Superior de Comercio y Administración (ESCA), Unidad Santo Tomás", "ESCA-SantoTomas"],
    ["Centro de Nanociencia y Micro-nanotecnología (CNMN)", "CNMN"],
    ["Unidad Profesional Interdisciplinaria de Energía y Movilidad (UPIEM)", "UPIEM"],
    ["Centro Interdisciplinario de Ciencias Marinas (CICIMAR)", "CICIMAR"],
    ["Escuela Superior de Ingeniería Química E Industrias Extractivas (ESIQIE)", "ESIQIE"],
    ["Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Ticomán", "ESIME-Ticoman"],
    ["Escuela Superior de Ingeniería y Arquitectura (ESIA), Unidad Ticomán", "ESIA-Ticoman"],
    ["Unidad Profesional Interdisciplinaria de Biotecnología (UPIBI)", "UPIBI"],
    ['Centro de Estudios Científicos y Tecnológicos (CECYT 3) "Estanislao Ramírez Ruiz"', "CECyT3"],
    ["Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Altamira", "CICATA-Altamira"],
    ["Escuela Superior de Ingeniería Textil (ESIT)", "ESIT"],
    ["Centro Interdisciplinario de Ciencias de la Salud, Unidad Milpa Alta (CICS UMA)", "CICS-MilpaAlta"],
    ["Dirección de Recursos Materiales E Infraestructura", "DRMI"],
    ["Escuela Nacional de Ciencias Biológicas (ENCB)", "ENCB"],
    ["Centro de Investigación y Desarrollo de Tecnología Digital (CITEDI)", "CITEDI"],
    ["Dirección de Difusión de Ciencia y Tecnología", "DDCyT"],
    ['Centro de Estudios Científicos y Tecnológicos (CECYT 18) "Zacatecas"', "CECyT18"],
    ["Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Legaría", "CICATA-Legaria"],
    ["Centro Interdisciplinario de Investigación para el Desarrollo Integral Regional (CIIDIR), Unidad Oaxaca", "CIIDIR-Oaxaca"],
    ["Escuela Superior de Ingeniería Química e Industrias Extractivas (ESIQIE)", "ESIQIE"],
    ["Escuela Superior de Ingeniería Mecánica y Eléctrica (ESIME), Unidad Azcapotzalco", "ESIME-Azcapotzalco"],
    ["Escuela Superior de Economía (ESE)", "ESE"],
    ["Unidad Profesional Interdisciplinaria de Ingeniería, Campus Guanajuato (UPIIG)", "UPIIG-Guanajuato"],
    ['Centro de Estudios Científicos y Tecnológicos (CECYT 8) "Narciso Bassols"', "CECyT8"],
    ["Unidad Profesional Interdisciplinaria de Ingeniería, Campus Tlaxcala (UPIIT)", "UPIIT-Tlaxcala"],
    ["Centro de Desarrollo de Productos Bióticos (CEPROBI)", "CEPROBI"],
    ["Dirección de Información Institucional", "DII"],
    ["Escuela Superior de Cómputo (ESCOM)", "ESCOM"],
    ["Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Morelos", "CICATA-Morelos"],
    ["Centro Interdisciplinario de Investigación para El Desarrollo Integral Regional (CIIDIR), Unidad Michoacán", "CIIDIR-Michoacan"],
    ["Defensoría de los Derechos Politécnicos", "DDP"],
    ["Dirección de Formación en Lenguas Extranjeras", "DFLE"],
    ["Dirección General", "DG"],
    ["Unidad Profesional Interdisciplinaria de Ingeniería, Campus Zacatecas (UPIIZ)", "UPIIZ-Zacatecas"],
    ["Centro de Innovación e Integración de Tecnologías Avanzadas (CIITA), Unidad Puebla", "CIITA-Puebla"],
    ["Dirección de Relaciones Internacionales", "DRI"],
    ["Dirección de Capital Humano", "DCH"],
    ['Centro de Estudios Científicos y Tecnológicos (CECYT 19) "Tecámac"', "CECyT19"],
    ["Dirección de Educación Media Superior", "DIEMS"],
    ["Coordinación General de Planeación E Información Institucional", "CGPII"],
    ["Coordinación de Imagen Institucional", "CII"],
    ['Centro de Estudios Científicos y Tecnológicos (CECYT 7) "Cuauhtémoc"', "CECyT7"],
    ['Centro de Estudios Científicos y Tecnológicos (CECYT 2) "Miguel Bernard"', "CECyT2"],
    ["Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Culiacán", "CVDR-Culiacan"],
    ["Centro Interdisciplinario de Investigación para el Desarrollo Integral Regional (CIIDIR), Unidad Durango", "CIIDIR-Durango"],
    ["Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Mazatlán", "CVDR-Mazatlan"],
    ["Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Campeche", "CVDR-Campeche"],
    ["Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Oaxaca", "CVDR-Oaxaca"],
    ["Centro de Investigación en Biotecnología Aplicada, IPN-tlaxcala (CIBA)", "CIBA-Tlaxcala"],
    ["Dirección de Cómputo y Comunicaciones", "DCC"],
    ['Centro de Estudios Científicos y Tecnológicos (CECYT 4) "Lázaro Cárdenas"', "CECyT4"],
    ["Secretaría de Investigación y Posgrado", "SIP"],
    ["Dirección de Vinculación y Desarrollo Regional", "DVDR"],
    ["Centro Mexicano para la Producción Más Limpia (CMP+L)", "CMP+L"],
    ["Centro de Investigación en Ciencia Aplicada y Tecnología Avanzada (CICATA), Unidad Querétaro", "CICATA-Queretaro"],
    ["Secretaría General", "SG"],
    ["Dirección de Egresados y Servicio Social", "DESS"],
    ["Centro de Lenguas Extranjeras (CENLEX), Unidad Santo Tomás", "CENLEX-SantoTomas"],
    ["Secretaría de Innovación E Integración Social", "SIIS"],
    ["Dirección de Bibliotecas y Publicaciones", "DBP"],
    ["Centro de Biotecnología Genómica (CBG)", "CBG"],
    ["Dirección de Educación Virtual", "DEV"],
    ['Centro de Estudios Cientificos y Tecnológicos (CECYT 11) "Wilfrido Massieu"', "CECyT11"],
    ["Dirección de Planeación y Organización", "DPO"],
    ["Centro de Vinculación y Desarrollo Regional (CVDR), Unidad Cancún", "CVDR-Cancun"],
    ["Dirección de Difusión Cultural", "DDC"],
    ["Unidad Politécnica de Gestión con Perspectiva de Género (UPGPG)", "UPGPG"],
    ['Unidad Profesional Interdisciplinaria de Ingeniería, Campus "Alejo Peralta" Puebla (UPIIAP)', "UPIIAP-Puebla"],
    ['Centro de Estudios Científicos y Tecnológicos (CECYT 20) "Natalia Serdán Alatriste"', "CECyT20"],
    ['Centro de Estudios Científicos y Tecnológicos (CECYT 13) "Ricardo Flores Magón"', "CECyT13"],
    ["Dirección de Recursos Materiales e Infraestructura", "DRMI"],
    ["Dirección de Incubación de Empresas Tecnológicas", "DIET"],
    ['Centro de Estudios Científicos y Tecnológicos (CECYT 15) "Diódoro Antúnez Echegaray"', "CECyT15"]
]);




/*
function obtenerListaDependencias() {
    return Array.from(mapaFolios.values());
}
*/





const opciones= [
  ...new Set(
    [...mapaFolios.values()]
      .map(obj => obj.dependencia)
  )
];


opciones.forEach(value => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    dependenciaInput.appendChild(option);
  });





//-------------------------------Funcion para obtener todos los Folios de una dependencia(Exclusivo de FDPO) 
function cargarFoliosPorDependencia(dependenciaBuscada) {

    const select = document.getElementById("folioSeleccionado");

    select.innerHTML = `
        <option value="">
            Selecciona una opción
        </option>
    `;

    for (const [folio, datos] of mapaFolios) {

        if (datos.dependencia === dependenciaBuscada) {

            const option = document.createElement("option");

            option.value = folio;

            option.textContent =
                `${folio} — ${datos.tipoDeBien}`;

            select.appendChild(option);
        }
    }
}
//--------------------Es el Listener para cargar los folios como opciones del select de folios------------------------


document.getElementById("dependencia").addEventListener("change",  function () {

          dependencia =this.value;
          setSelectValue("tipoDeSolicitud","");
          let Folio= document.getElementById("folioInput");
        Folio.value=""; 
        if (!dependencia) {
            alert("Selecciona una dependencia.");
            return;
        }

        cargarFoliosPorDependencia(dependencia);
    });

//-----------------Es el Listener que carga automatico el tipo de solicitud atraves de el folio generado

document
    .getElementById("folioSeleccionado")
    .addEventListener("change", function () {

        const folio = this.value;
        
        if (!folio) {
            return;
        }

        const datos = mapaFolios.get(folio);

        if (!datos) {
            return;
        }
        let Folio= document.getElementById("folioInput");
        Folio.value=folio;
        setSelectValue(
            "tipoDeSolicitud",
            datos.tipoDeBien
        );
//        document.getElementById("folioSeleccionado");
    });







function actualizarObligatoriedadFila(fila) {
 /*const equipo = fila.querySelector(".obligatorio");
  if (!equipo) return;

  const tieneEquipo = equipo.value.trim() !== "";
  const campos = fila.querySelectorAll("input, textarea, select");

  campos.forEach(campo => {
    if (tieneEquipo) {
      campo.setAttribute("required", "required");
    } else {
      campo.removeAttribute("required");
    }
  });
*/  
}


//----------------Esta parte se encarga de detectar un cambio en las celdas de la tabla y cuando recibe un cambio que no es 
//----------------en la clase obligatorio este no reacciona, en caso afirmativo cambio el estado de required
//--------------------------------------** *------------------------------------------/

document.getElementById("tablaBody").addEventListener("input", function (e) {
  if (!e.target.classList.contains("obligatorio")) return;

  const fila = e.target.closest("tr");
  actualizarObligatoriedadFila(fila);
});



document.getElementById("tablaBody2").addEventListener("input", function (e) {
  if (!e.target.classList.contains("obligatorio")) return;

  const fila = e.target.closest("tr");
  actualizarObligatoriedadFila(fila);
});


document.getElementById("tablaBody3").addEventListener("input", function (e) {
  if (!e.target.classList.contains("obligatorio")) return;

  const fila = e.target.closest("tr");
  actualizarObligatoriedadFila(fila);
});

document.getElementById("tablaCotizaciones").addEventListener("input", function (e) {
  if (!e.target.classList.contains("obligatorio")) return;
  const fila = e.target.closest("tr");
  actualizarObligatoriedadFila(fila);
});






document.getElementById("tablaBody4").addEventListener("input", function (e) {
  if (!e.target.classList.contains("obligatorio")) return;

  const fila = e.target.closest("tr");
  actualizarObligatoriedadFila(fila);
});







document.getElementById("tablaBody5").addEventListener("input", function (e) {
  if (!e.target.classList.contains("obligatorio")) return;

  const fila = e.target.closest("tr");
  actualizarObligatoriedadFila(fila);
});







function obtenerNumeroFila1(){
  return document.querySelectorAll("#tablaBody tr").length + 1;
}
function obtenerNumeroFila1_1(){
  return document.querySelectorAll("#tablaBody1_1 tr").length + 1;
}
function obtenerNumeroFila2(){
  return document.querySelectorAll("#tablaBody2 tr").length + 1;
}

function obtenerNumeroFila3(){
  return document.querySelectorAll("#tablaBody3 tr").length + 1;
}
function obtenerNumeroFilaP(){
  return document.querySelectorAll("#tablaBodyP tr").length + 1;
}

function obtenerNumeroFilaC(){
  return document.querySelectorAll("#tablaCotizaciones tr").length + 1;
}

function obtenerNumeroFila4(){
 // return document.querySelectorAll("#tablaBody4 tr").length + 1;
 const filas = document.querySelectorAll("#tablaBody4 tr");

    let numero = 1;

    filas.forEach(fila => {

        // No contar ejemplos
        if (
            fila.classList.contains("ejemplo") ||
            fila.querySelector(".ejemplo")
        ) {
            return;
        }

    // No contar total
         if (fila.id === "filaTotalTabla4") {
            return;
        }

        numero++;
    });

    return numero;
}

function obtenerNumeroFila5(){
  return document.querySelectorAll("#tablaBody5 tr").length + 1;
}




function formatearMiles(input) {
  // Quitar todo menos números y punto
  let valor = input.value.replace(/[^0-9.]/g, "");

  // Evitar más de un punto decimal
  const partes = valor.split(".");
  if (partes.length > 2) {
    valor = partes[0] + "." + partes.slice(1).join("");
  }
  // Separar parte entera y decimal
  let [entero, decimal] = valor.split(".");

  // Agregar separador de miles
  entero = entero.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  input.value = decimal !== undefined
    ? `${entero}.${decimal.slice(0,2)}`
    : entero;
}



function crearFilaTotalTabla4() {

  const tbody = document.getElementById("tablaBody4");

  // Si ya existe, no crear otra
  if (document.getElementById("filaTotalTabla4")) return;

  const filaTotal = document.createElement("tr");

  filaTotal.id = "filaTotalTabla4";
  filaTotal.classList.add("fila-total");

  filaTotal.innerHTML = `
    <td></td>

    <td colspan="4">
      <strong>TOTAL</strong>
    </td>

    <td id="totalCantidad_T4"></td>

    <td></td>
    <td></td>

    <td id="totalPrecio1_T4"></td>

    <td id="totalPrecioIVA1_T4"></td>

    <td></td>
    <td class="paso"></td>

    <td id="totalPrecio2_T4"></td>

    <td id="totalPrecioIVA2_T4"></td>

    <td></td>
    <td class="paso"></td>
  `;

  tbody.appendChild(filaTotal);

  actualizarTotalesTabla4();
}




function numeroSinFormato(valor) {

  return Number(
    String(valor || "").replace(/,/g, "")
  ) || 0;
}


function formatoMilesNumero(numero) {

  return numero.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}


function actualizarTotalesTabla4() {

  let totalCantidad = 0;
  let totalPrecio1 = 0;
  let totalPrecioIVA1 = 0;
  let totalPrecio2 = 0;
  let totalPrecioIVA2 = 0;

  document
    .querySelectorAll('#tablaBody4 tr:not(#filaTotalTabla4)')
    .forEach(fila => {

        if (fila.style.display === "none") {
                     return;
        }   
      const cantidad =
        fila.querySelector('[name^="cantidad_T4R"]');

      const precio1 =
        fila.querySelector('[name^="precio_T4R"]:not([name$="RO"])');

      const precioIVA1 =
        fila.querySelector('[name^="precioTotal_T4R"]');

      const precio2 =
        fila.querySelector('[name^="precio2_T4R"]:not([name$="RO"])');

      const precioIVA2 =
        fila.querySelector('[name^="precioTotal2_T4R"]');

      if (cantidad) {
        totalCantidad += numeroSinFormato(cantidad.value);
      }

      if (precio1) {
        totalPrecio1 += numeroSinFormato(precio1.value);
      }

      if (precioIVA1) {
        totalPrecioIVA1 += numeroSinFormato(precioIVA1.value);
      }

      if (precio2) {
        totalPrecio2 += numeroSinFormato(precio2.value);
      }

      if (precioIVA2) {
        totalPrecioIVA2 += numeroSinFormato(precioIVA2.value);
      }
    });


  document.getElementById("totalCantidad_T4").textContent =
    totalCantidad;

  document.getElementById("totalPrecio1_T4").textContent =
    "$" + formatoMilesNumero(totalPrecio1);

  document.getElementById("totalPrecioIVA1_T4").textContent =
    "$" + formatoMilesNumero(totalPrecioIVA1);

  document.getElementById("totalPrecio2_T4").textContent =
    "$" + formatoMilesNumero(totalPrecio2);

  document.getElementById("totalPrecioIVA2_T4").textContent =
    "$" + formatoMilesNumero(totalPrecioIVA2);
}









//------------------------------ajuste automatico de textarea grandes-----------------------------------------------------------



/*
function activarAutoExpand(fila){
  const textareas = fila.querySelectorAll(".auto-expand");
  textareas.forEach(textarea => {
    textarea.addEventListener("input", () => {
      textarea.style.height = "auto";
      textarea.style.height = textarea.scrollHeight + "px";
    });
  });
}
*/



function ajustarAlturaTextarea(textarea) {

    if (!textarea) return;

    textarea.style.height = "auto";

    textarea.style.height =
        textarea.scrollHeight + "px";
}

function activarAutoExpand(fila) {

    const textareas =
        fila.querySelectorAll(
            ".auto-expand"
        );

    textareas.forEach(textarea => {

        textarea.addEventListener(
            "input",
            () => {

                ajustarAlturaTextarea(
                    textarea
                );

            }
        );

    });
}

function recalcularAutoExpand() {

    document
        .querySelectorAll(
            "textarea.auto-expand"
        )
        .forEach(textarea => {

            // Solo calcular los visibles
            if (
                textarea.offsetParent === null
            ) {
                return;
            }

            ajustarAlturaTextarea(
                textarea
            );

        });
}











document.getElementById("miFormulario").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
    }
});




//---------------------------Generar Folio
function generarFolio() {
   return Math.random().toString(36).substr(2, 8).toUpperCase();
}











function siguiente(numero,numeroActivar){

  document
    .getElementById(`paso${numero}`)
    .classList.remove("activo");

  document
    .getElementById(`paso${numeroActivar}`)
    .classList.add("activo");

     requestAnimationFrame(() => {

        recalcularAutoExpand();

    }); 
}


function anterior(numero){

  document
    .getElementById(`paso${numero}`)
    .classList.remove("activo");

  document
    .getElementById(`paso${numero-1}`)
    .classList.add("activo");
}
function soloActivar(numero){
if(document
    .getElementById(`paso${numero}`)
    .classList.contains("activo")){
         document
    .getElementById(`paso${numero}`)
    .classList.remove("activo");    
    }else{

  document
    .getElementById(`paso${numero}`)
    .classList.add("activo");
  }
}



function precioTotalMasIVA(precioInput) {
      
               
        
            let precioTotal=precioInput.dataset.precio;
            let cantidad=precioInput.dataset.cant;
        
        
        let cantidadInput=document
        .getElementById(cantidad);
        
        let precioTotalinput=document
        .getElementById(precioTotal);
        
       let valorUnitario = Number(
                precioInput.value.replace(/,/g, "")
              );

              precioTotal = valorUnitario * cantidadInput.value * 1.16;

                precioTotalinput.value = formatoMilesNumero(precioTotal);

              //   precioTotal=valorUnitario*cantidadInput.value*1.16;
                
             //   precioTotalinput.value=precioTotal;    

//            formatearMiles(precioTotalinput);
            actualizarTotalesTabla4();    
            }
    
document.querySelector(".Tabla4").addEventListener("change",function (event){
    
                           const origen = event.target; 
                           const precios = document.querySelectorAll(`[data-cant="${origen.id}"]`);   
            document.querySelectorAll(`[data-relleno="${origen.id}"]`).forEach(destino => {
                destino.value = origen.value;
            }); 
                           
                           if(precios){
                               precios.forEach(element => {
                              
                                precioTotalMasIVA(element);
                               });
                               
                           }
                           if(!origen.dataset.cant){
                                    return;
                               }

                           precioTotalMasIVA(event.target);

               });


function actualizarSelectorColumnas() {

    const tabla = document
        .getElementById("tablaGestionColumnas").value;

    const selector = document
        .getElementById("columnaGestion");

    selector.innerHTML = "";

    selector.add(new Option(
        "-- Selecciona una columna --", ""
    ));

    (columnasExtra[tabla] ?? []).forEach(columna => {

        const estado = columna.activo !== false
            ? "Activa"
            : "Inactiva";

        selector.add(new Option(
            `${columna.encabezado} (${estado})`,
            columna.id
        ));

    });

}


document.getElementById("tablaGestionColumnas")
    .addEventListener("change", actualizarSelectorColumnas);

//------------------------------------------editar para el selector de correo--------------------------------

function actualizarSelectorCorreos() {

    
    const selector = document
        .getElementById("correosGestion");

    selector.innerHTML = "";

    selector.add(new Option(
        "-- Selecciona un correo --", ""
    ));

    (correosExtra ?? []).forEach(correo => {

        const estado = correo.activo !== false
            ? "Activa"
            : "Inactiva";

        selector.add(new Option(
            `${correo.correo} (${estado})`,
            correo.id
        ));

    });

}


actualizarSelectorCorreos();











/*dependencia.addEventListener("mousedown", e => {
  e.preventDefault();
});
*/
//V6
// const direccionEnlace="https://script.google.com/macros/s/AKfycbwGftGIEgkoj3eXcFHXFDOuKpWsoQdaivav-wBPdMP3k7CpR_TJyfhwxCv3qmbLvqa2YA/exec"


// V7 
//const direccionEnlace="https://script.google.com/macros/s/AKfycbyrrLXQMsrqpSoPDWpkb4FCWwzxHjsVFTRmGEgajnz53ZTFpJOXEvK6PqGyDOrcJpE4/exec"


//V8 
// 
const direccionEnlace="https://script.google.com/macros/s/AKfycby9jNmixia074z8R6NI03VzvQii_rmHJ7xaoHKQ9X3OwWeYZB94cqkN6cewmbNzqTnq/exec"


let folioActual=null;
let edicionActual=null;
let numerodeEnvio=0;
let ExistenciaDeCotizaciones=false;
let ExistenciaDeCotizaciones_T4=false;
let folioCargado = false;
let objetoFDNCargado = null;



let ExistenciaDeCotizacionesA2=false;
let ExistenciaDeCotizacionesA2_T4=false;



async function obtenerColumnasExtra() {

    const res = await fetch(direccionEnlace, {

        method: "POST",

        body: JSON.stringify({
            action: "obtenerColumnasExtra"
        })

    });

    const json = await res.json();

    if (!res.ok || !json.success) {

        throw new Error("Error al recuperar las columnas");

    }

columnasExtra = json.columnas ?? { T1: [] };
configuracionLista = true;
    actualizarSelectorColumnas();

    construirTodosLosEncabezados();

}

async function gestionarEstadoColumna(activo) {

    if (folioCargado ||
        !configuracionLista ||
        guardandoConfiguracion) return;

    const tabla = document
        .getElementById("tablaGestionColumnas").value;

    const id = document
        .getElementById("columnaGestion").value;

    if (!id) {

        alert("Selecciona una columna");
        return;

    }

    const nuevaBase = structuredClone(columnasExtra);

    cambiarEstadoColumna(
        nuevaBase,
        tabla,
        id,
        false,
        activo
    );

    guardandoConfiguracion = true;
    bloquearConfiguracionColumnas(true);

    try {

        const res = await fetch(direccionEnlace, {

            method: "POST",

            body: JSON.stringify({

                action: "guardarColumnasExtra",
                columnas: nuevaBase

            })

        });

        const json = await res.json();

        if (!res.ok || !json.success) {

            throw new Error("Error al guardar");

        }

        columnasExtra = nuevaBase;

        construirEncabezados(
            tabla,
            columnasExtra[tabla]
        );

        const encabezado = document
            .getElementById(`encabezados${tabla}`);

        encabezado?.closest("table")
            .querySelectorAll(`[data-columna="extraC${id}"]`)
            .forEach(celda => {

                celda.classList.toggle(
                    "columna-inactiva",
                    !activo
                );

            });

        actualizarSelectorColumnas();

        alert(activo
            ? "Columna recuperada"
            : "Columna eliminada");

    } catch (e) {

        alert("No se pudo modificar la columna");

    } finally {

        guardandoConfiguracion = false;
        bloquearConfiguracionColumnas(folioCargado);

    }

}



document.getElementById("eliminarColumna")
    .addEventListener("click", () => {
        gestionarEstadoColumna(false);
    });

document.getElementById("recuperarColumna")
    .addEventListener("click", () => {
        gestionarEstadoColumna(true);
    });



async function registrarColumna(tabla) {

    if (folioCargado) return;

    const campoEncabezado =
        document.getElementById(`Encabezado${tabla}`);

    const campoTipo =
        document.getElementById(`tipoDeCampo${tabla}`);

    const encabezado = campoEncabezado.value.trim();
    const tipo = campoTipo.value;

    if (!encabezado || !tipo) {

        alert("Completa los campos de la nueva columna");
        return;

    }

    const nuevaBase = structuredClone(columnasExtra);

    nuevaBase[tabla] ??= [];

    const id = Math.max(
        0,
        ...nuevaBase[tabla].map(columna => columna.id)
    ) + 1;
const campoOpciones = document.getElementById(
    `Opciones${tabla}`
);

const campoInformacion = document.getElementById(
    `Informacion${tabla}`
);

const opciones = tipo === "select"
    ? [...new Set(
        campoOpciones.value
            .split(/\r?\n/)
            .map(opcion => opcion.trim())
            .filter(Boolean)
      )]
    : [];

const informacion = campoInformacion.value.trim();

if (tipo === "select" && opciones.length === 0) {

    alert("Captura las opciones de la lista desplegable");
    return;

}





const nuevaColumna = {

    id: id,
    encabezado: encabezado,
    tipo: tipo,
    opciones: opciones,
    informacion: informacion,
    activo: true

};
    nuevaBase[tabla].push(nuevaColumna);

    bloquearConfiguracionColumnas(true);

    try {

        const res = await fetch(direccionEnlace, {

            method: "POST",

            body: JSON.stringify({

                action: "guardarColumnasExtra",
                columnas: nuevaBase

            })

        });

        const json = await res.json();

        if (!res.ok || !json.success) {

            throw new Error("Error al guardar");

        }

        columnasExtra = nuevaBase;

        construirEncabezados(
            tabla,
            columnasExtra[tabla]
        );
        
        actualizarSelectorColumnas();
        campoEncabezado.value = "";
        campoTipo.value = "";
        campoOpciones.value = "";
        campoInformacion.value = "";

        campoOpciones.hidden = true;



        alert("Columna registrada correctamente");

    } catch (e) {

        alert("No se pudo registrar la columna");

    } finally {

        bloquearConfiguracionColumnas(folioCargado);

    }

}

function bloquearConfiguracionColumnas(estado) {

    document.querySelectorAll(".configuracion-columna")
        .forEach(campo => {

            campo.disabled = estado;

        });

    document.getElementById("cargarFolio").disabled = estado;

}

document.querySelectorAll(".agregar-columna")
    .forEach(boton => {

        boton.addEventListener("click", function () {

            registrarColumna(this.dataset.tabla);

        });

    });





    function construirObservacionExtra(tabla, columna, revision) {

    const referencias = {

        T1: "ObsProgramaAcademicoDPO",
        T1_1: "ObsProgramaAcademicoDPO",
        T2: "ObsLOCEdificioDPO_T2",
        T3: "ObsEdificioDPO_T3",
        TP: "ObsEdificioDPO_T3",
        TC: "ObsNombreCotDPO_T3",
        T4: "ObsProgramaAcademicoDPO_T4",
        T5: "ObsProgramaAcademico_T5"

    };

    const referencia = document.querySelector(
        `[name="${referencias[tabla]}"]`
    );

    const tbody = referencia?.closest("tbody");

    if (!tbody) return;

    const clave = `${tabla}_C${columna.id}`;

    const nombreObs = `ObsExtra_${clave}`;
    const nombreDuda = `DudaExtra_${clave}`;

    const idFila = `filaObsExtra_${clave}`;

    let fila = document.getElementById(idFila);

    if (!fila) {

        fila = document.createElement("tr");

        fila.id = idFila;

        fila.classList.add("observacion-extra");

        const titulo = document.createElement("td");

        const celdaObs = document.createElement("td");

        const celdaDuda = document.createElement("td");

        const observacion = document.createElement("textarea");

        const duda = document.createElement("textarea");

        observacion.name = nombreObs;
        observacion.id = nombreObs;
        observacion.className = "auto-expand input_tabla";
        observacion.rows = 1;
        observacion.readOnly = !revision;

        observacion.setAttribute("form", "miFormulario");

        duda.name = nombreDuda;
        duda.id = nombreDuda;
        duda.className = "auto-expand input_tabla";
        duda.rows = 1;
        duda.readOnly = revision;

        duda.setAttribute("form", "miFormulario");

        celdaObs.appendChild(observacion);
        celdaDuda.appendChild(duda);

        fila.append(titulo, celdaObs, celdaDuda);

        tbody.appendChild(fila);

        activarAutoExpand(fila);

    }

    fila.cells[0].textContent = columna.encabezado;

    document.getElementById(nombreObs).setAttribute(
        "aria-label",
        `Observación de la DPO: ${columna.encabezado}`
    );

    document.getElementById(nombreDuda).setAttribute(
        "aria-label",
        `Duda de la dependencia: ${columna.encabezado}`
    );

    fila.style.display =
        columna.activo === false ? "none" : "";

}

function agregarBotonesEncabezadoExtra(th, tabla, columna) {

    const clave = `${tabla}_C${columna.id}`;

    // BOTÓN DE OBSERVACIONES

    const botonObs = document.createElement("button");

    botonObs.type = "button";
    botonObs.className = "abrir-observaciones";

    botonObs.dataset.observacion = `ObsExtra_${clave}`;

    botonObs.dataset.duda = `DudaExtra_${clave}`;

    botonObs.textContent = "Observaciones";

    th.appendChild(botonObs);

    // BOTÓN DE INFORMACIÓN

    if (columna.informacion) {

        const botonInfo = document.createElement("button");

        botonInfo.type = "button";

        botonInfo.className = "informacion";

        botonInfo.dataset.info = `InfoExtra_${clave}`;

        botonInfo.setAttribute(
            "aria-label",
            `Información: ${columna.encabezado}`
        );

        const imagen = document.createElement("img");

        imagen.src = "Icono de info.png";
        imagen.title = "Información";
        imagen.alt = "Información";

        botonInfo.appendChild(imagen);

        const textoInfo = document.createElement("textarea");

        textoInfo.id = `InfoExtra_${clave}`;

        textoInfo.className = "paso info";

        textoInfo.readOnly = true;

        textoInfo.value = columna.informacion;

        th.append(botonInfo, textoInfo);

    }

}


















async function registrarCorreo() {

    if (folioCargado) return;

    const campoCorreo =
        document.getElementById(`inputCorreo`);


    const correo = campoCorreo.value.trim();
    
    if (!correo || !campoCorreo.checkValidity()) {

        alert("Captura un correo válido");
        return;

    }
    const nuevaBaseCorreo = structuredClone(correosExtra);
    
    const existente = nuevaBaseCorreo.find(objeto =>

        objeto.correo.toLowerCase() === correo.toLowerCase()

    );
    
if (existente) {

        if (existente.activo !== false) {

            alert("El correo ya está registrado");
            return;

        }

        existente.activo = true;

    } else {

        const id = Math.max(

            0,

            ...nuevaBaseCorreo.map(objeto => Number(objeto.id))

        ) + 1;

        nuevaBaseCorreo.push({

            id: id,
            correo: correo,
            activo: true

        });

    }
 try {

        await guardarConfiguracionCorreos(nuevaBaseCorreo);

        campoCorreo.value = "";

        alert("Correo registrado correctamente");

    } catch (error) {

        alert(error.message);

    }

}




async function eliminarCorreo() {

    if (folioCargado) return;

    const id = document.getElementById("correosGestion").value;

    if (!id) {

        alert("Selecciona un correo");
        return;

    }

    const nuevaBaseCorreo = structuredClone(correosExtra);

    const correo = nuevaBaseCorreo.find(objeto =>

        String(objeto.id) === id

    );

    if (!correo) return;

    if (!confirm(`¿Deseas desactivar ${correo.correo}?`)) return;

    correo.activo = false;

    try {

        await guardarConfiguracionCorreos(nuevaBaseCorreo);

        alert("Correo desactivado correctamente");

    } catch (error) {

        alert(error.message);

    }

}



    

async function cargarCorreosExtra() {

    try {

        const res = await fetch(direccionEnlace, {

            method: "POST",

            body: JSON.stringify({

                action: "obtenerCorreosExtra"

            })

        });

        const json = await res.json();

        if (!res.ok || !json.success) {
            throw new Error(json.message || "Error al recuperar correos");
        }

        correosExtra = json.correos ?? [];

        actualizarSelectorCorreos();

    } catch (error) {

        

        alert("No se pudo recuperar la lista de correos");

    }

}



async function guardarConfiguracionCorreos(nuevaBaseCorreo) {

    const res = await fetch(direccionEnlace, {

        method: "POST",

        body: JSON.stringify({

            action: "guardarCorreoExtra",

            correos: nuevaBaseCorreo

        })

    });

    const json = await res.json();

    if (!res.ok || !json.success) {

        throw new Error(json.message || "Error al guardar");

    }

    correosExtra = nuevaBaseCorreo;

    actualizarSelectorCorreos();

}





document.getElementById("agregarCorreo")
    .addEventListener("click", registrarCorreo);

document.getElementById("eliminarCorreo")
    .addEventListener("click", eliminarCorreo);






//----------------------------------------cargar Ultimo Guardado





function cargarDatosPorFolio(dependencia,tipoDeEquipamento,folio,data) {   
   





        // alert(data.dependencia + "  su funcion y accion funcionan bien.Hora de la actualizacion:" + data.fechaModificacion +". el Origen es un" + json.origen );
        const form = document.getElementById("miFormulario");

        // Limpiar tabla
         const tbody = document.getElementById("tablaBody");
         const tbody1 = document.getElementById("tablaBody1_1");
         const tbody2 = document.getElementById("tablaBody2");
         const tbody3 = document.getElementById("tablaBody3");
         const tbodyP = document.getElementById("tablaBodyP");
         const tbodyC = document.getElementById("tablaCotizaciones");
         const tbody4 = document.getElementById("tablaBody4");
         const tbody5 = document.getElementById("tablaBody5");
         /*
                const tbody6 = document.getElementById("tablaBody6");
         */
         tbody.innerHTML = "";
         tbody1.innerHTML = "";
         tbody2.innerHTML = "";
         tbody3.innerHTML = "";
         tbodyP.innerHTML = "";
         tbodyC.innerHTML = "";
         tbody4.innerHTML = "";
         tbody5.innerHTML = "";
         /*  tbody6.innerHTML = "";

         */
         // Reconstruir filas
           //  const filas = data.__filas || 10;
            //  for (let i = 1; i <= filas; i++) {
           //    agregarFila();
          //  }
  
           folioActual = folio;
           edicionActual=data.edicion;
    if(data.numeroEnvio>=0){      
             numerodeEnvio=data.numeroEnvio;
    }
      // Restaurar selects encadenados
    /*setSelectValue("secretaria", data.secretaria);

    setTimeout(() => {
    setSelectValue("direccion", data.direccion);

    setTimeout(() => {
    setSelectValue("nivel", data.nivel);

    setTimeout(() => {
    */

    // folioValor.value=data.folio;
   setSelectValue("dependencia", data.dependencia);

   setSelectValue("tipoDeSolicitud", data.tipoDeSolicitud);

   document.getElementById("folioInput").value=folioActual;

   document.getElementById("Envio").value=numerodeEnvio;

   Object.keys(data).forEach(name => {
                          if (name.includes("__filas")) return;
                          if (name.includes("R")) return; //quitamos los campos de la tabla
                          if(name.includes("secretaria")) return;
                          if(name.includes("direccion")) return; 
                          if(name.includes("nivel")) return; 
                         // if(name.includes("dependencia")) return; 
                          const campo = document.querySelector(`[name="${name}"]`);
                          if (!campo) return;
                          
    campo.value = data[name];

    if (campo.tagName === "TEXTAREA") {
      campo.style.height = "auto";
      campo.style.height = campo.scrollHeight + "px";
    }
  });




      
      // ⬇️ Ahora sí, restaurar la tabla
      /*  restaurarTabla(data);
      actualizarOpcionesProgramas();
      actualizarOpcionesEdificio();
      actualizarOpcionesEspacios();

      actualizarOpcionesCotizacion1();
      actualizarOpcionesCotizacion2();

      actualizarSelects(data);
      restaurarClavesTabla2(data);
      */
      restaurarTabla(data);

      actualizarOpcionesProgramas();
      actualizarOpcionesEdificio();

      actualizarOpcionesCotizacion1();
      actualizarOpcionesCotizacion2();

      actualizarSelects(data);

      restaurarClavesTabla2(data);
      actualizarOpcionesEspacios(data);








      document
          .querySelectorAll(".Tabla4 .unitario")
          .forEach(precioInput => {
                 precioTotalMasIVA(precioInput);
        });



      document.querySelectorAll(".check-verificacion").forEach(check => {

      if (data.hasOwnProperty(check.name)) {
        check.checked = (data[check.name] === true)||(data[check.name] === "true");
      }

      });


      document.querySelectorAll("#tablaBody tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
      });
      document.querySelectorAll("#tablaBody2 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
      });
                document.querySelectorAll("#tablaBody3 tr").forEach(fila => {
                                  actualizarObligatoriedadFila(fila);
                 });
                document.querySelectorAll("#tablaBody4 tr").forEach(fila => {
                                       actualizarObligatoriedadFila(fila);
                });
                document.querySelectorAll("#tablaBody5 tr").forEach(fila => {
                                             actualizarObligatoriedadFila(fila);
                });

                tbody4.addEventListener("change",function (e) {

                 if (
                           !e.target.name?.startsWith("precio_T4R") &&
                            //      !e.target.id?.startsWith("ProgramaAcademico_Select_T4R")&&
                           !e.target.name?.startsWith("precio2_T4R")
                  ) return;
    

                  let precioInputF=e.target;
                  precioTotalMasIVA(precioInputF);

           });
           /* document.querySelectorAll(
           '#tablaBody5 textarea[name^="ProgramaAcademico_T5R"],' +
           '#tablaBody5 textarea[name^="Espacio_T5R"],'+'#tablaBody5 textarea[name^="nombredelEquipo_T5R"]').forEach(campo=>{
                  const origen = document.getElementById(campo.dataset.relleno);
                  campo.value=origen.value;
               });

           */
        document.querySelectorAll(
            "#tablaBody5 [data-relleno]").forEach(campo=>{
                  
                  const origen = document.getElementById(campo.dataset.relleno);
                  if (!origen) return;
                  campo.value=origen.value;
            });
      
                 /*
                              document.querySelectorAll("#tablaBody6 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
                                   });
                   */
                   //    }, 0);
                  //  }, 0);
                  //  }, 0);
                         terminarEstadoCarga("Cargando solicitud por folio");
                         alert("📂 Datos cargados correctamente");
                         folioCargado=true;
    }









document.getElementById("cargarFolio").addEventListener("click", async function () {   
    mostrarEstadoCarga("Cargando solicitud por folio");
    document.getElementById("agregarColumnaT1").disabled = true;
    document.getElementById("EncabezadoT1").disabled = true;
    document.getElementById("tipoDeCampoT1").disabled = true;


    const folio = document.getElementById("folioInput").value.trim();

    const dependencia = document.getElementById("dependencia").value.trim();
   
  const tipoDeEquipamento = document.getElementById("tipoDeSolicitud").value.trim();
  try{
         const res = await fetch(direccionEnlace, {
                     method: "POST",
                     body: JSON.stringify({
                                          action: "cargarUltimaVersion",
                                          dependencia:dependencia,
                                          tipoDeBien:tipoDeEquipamento,
                                          folio:folio
                      })
               });
           const json = await res.json();



       if (!res.ok) {
              throw new Error("Error al consultar la solicitud");
       }      

       const esNuevo = json.data == null;

       const data = esNuevo 
              ? {
               __folio: folio,
               dependencia: dependencia,
               tipoDeSolicitud: tipoDeEquipamento,
               numeroEnvio: 0,
               edicion: null,

               __filas1: 1,
               __filas1_1: 1,
               __filas2: 1,
               __filas3: 1,
               __filasP: 1,
               __filasC: 1,
               __filas4: 1,
               __filas5: 1
       }: json.data;

          columnasExtra = json.columnas ?? { T1: [] };

          if (esNuevo) {
                document.getElementById("miFormulario").reset();

                     ultimoBorradorGuardado = "";
                      urlCotizacionesActuales = {};
                     nombresCotizacionesActuales = {};
          }

        // const data =json.data;



         objetoFDNCargado = JSON.parse(JSON.stringify(data));
 

         cargarDatosPorFolio(dependencia,tipoDeEquipamento,folio,data);






        } catch (e) {
                          terminarEstadoCarga("Cargando solicitud por folio");
                          alert("⚠️ Error de conexión al cargar los Datos");
            }

});







//---------------------------GuardarBorrador--------------------------------------------------


//--------------------------Funcion-------------------------------


let ultimoBorradorGuardado = "";
let temporizadorAutoguardado ;


async function guardarBorradorAutomatico(mostrarAlerta = false) {
    
    if (!folioCargado) {
        return;
    }
 


  const form = document.getElementById("miFormulario");
  const formData = new FormData(form);

  const data = {};

  formData.forEach((value, key) => {
    if (value instanceof File) return;
    data[key] = value;
  });


  
 
  
    // Guardamos también el número de filas actuales
data.__filas1 =
    document.querySelectorAll(
        "#tablaBody tr:not(.ejemplo)"
    ).length;
data.__filas1_1 =
    document.querySelectorAll(
        "#tablaBody1_1 tr:not(.ejemplo)"
    ).length;    

data.__filas2 =
    document.querySelectorAll(
        "#tablaBody2 tr:not(.ejemplo)"
    ).length;

data.__filas3 =
    document.querySelectorAll(
        "#tablaBody3 tr:not(.ejemplo)"
    ).length;

data.__filasP =
    document.querySelectorAll(
        "#tablaBodyP tr:not(.ejemplo)"
    ).length;


data.__filasC =
    document.querySelectorAll(
        "#tablaCotizaciones tr:not(.ejemplo)"
    ).length;



data.__filas4 =
    document.querySelectorAll(
        "#tablaBody4 tr:not(.ejemplo):not(#filaTotalTabla4)"
    ).length;

data.__filas5 =
    document.querySelectorAll(
        "#tablaBody5 tr:not(.ejemplo)"
    ).length;
/*
  data.__filas1 = document.querySelectorAll("#tablaBody tr").length;
  data.__filas2 = document.querySelectorAll("#tablaBody2 tr").length;
  data.__filas3 = document.querySelectorAll("#tablaBody3 tr").length;
  data.__filas4 = document.querySelectorAll("#tablaBody4 tr").length;
  data.__filas5 = document.querySelectorAll("#tablaBody5 tr").length;

*/



  data.numeroEnvio=numerodeEnvio; 
  data.edicion = edicionActual;
  data.__folio = folioActual;
  data.__envioDependencia = false;
document.querySelectorAll(".check-verificacion").forEach(check => {

    data[check.name] = check.checked;

});



const borradorActual = JSON.stringify(data);

if (!mostrarAlerta && borradorActual === ultimoBorradorGuardado) {
    return;
}


try {

    const partes = dividirData(data);

const res = await fetch(direccionEnlace, {
    method: "POST",
    body: JSON.stringify({
        action: "guardarBorrador",
           json1: partes[0],
           json2: partes[1],
           json3: partes[2],
           json4: partes[3],
           json5: partes[4],   
           json6: partes[5],
           json7: partes[6],
           json8:partes[7],
           json9:partes[8],
           json10:partes[9],
           json11: partes[10],
           json12: partes[11],
           json13: partes[12],
           json14: partes[13],
           json15: partes[14],   
           json16: partes[15],
           json17: partes[16],
           json18:partes[17],
           json19:partes[18],
           json20:partes[19]
    })
});

/*
    const res = await fetch(direccionEnlace, {
      method: "POST",
      body: JSON.stringify({action: "guardarBorrador", data})
    });

*/  
// ---------------Nuevo------------------------------------------- 

  const json = await res.json();
if (json.success) {

    ultimoBorradorGuardado = borradorActual;

    if (mostrarAlerta) {
                alert(
                    `✅ Borrador guardado correctamente. Tu folio es: ${folioActual}`
                );
            }else{
            mostrarEstadoGuardado("✅ Borrador guardado automáticamente");
            }
   //   alert(`✅ Borrador guardado correctamente. Tu folio es: ${folioActual}`);
    } else {
              if (mostrarAlerta) {
        
                    alert("⚠️ Error al guardar el borrador: " + json.message);
              }else{
                mostrarEstadoGuardado("⚠ Error al guardar");

              }     
    }
  } catch (e) {
         if (mostrarAlerta) {            
                     alert("⚠️ Error de conexión al guardar el borrador");
         }else{
            mostrarEstadoGuardado("⚠ Error de conexión");
         }            
  }

};
   // tu código actual para guardar





   let temporizadorToast;

function mostrarEstadoGuardado(mensaje) {

    const toast = document.getElementById("estadoGuardado");

    clearTimeout(temporizadorToast);

    toast.textContent = mensaje;
    toast.classList.add("mostrar");

    temporizadorToast = setTimeout(() => {
        toast.classList.remove("mostrar");
    }, 2500);
}
let temporizadorEspera;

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
/*function mostrarEstadoCarga(mensaje) {

    const toast = document.getElementById("estadoGuardado");

    toast.textContent = mensaje;
    toast.classList.add("mostrar");
}
*/


function terminarEstadoCarga(mensaje) {

    const toast = document.getElementById("estadoCarga");

    toast.classList.remove("mostrar");
               
}






















/*
document
    .getElementById("miFormulario")
    .addEventListener("input", () => {

        clearTimeout(temporizadorAutoguardado);

        temporizadorAutoguardado = setTimeout(() => {

            guardarBorradorAutomatico(false);

        }, 20000);


    });

setInterval(() => {
  guardarBorradorAutomatico(false);
}, 1200000);

*/



let hayCambios = false;

document
  .getElementById("miFormulario")
  .addEventListener("input", () => {

    hayCambios = true;

    clearTimeout(temporizadorAutoguardado);

    temporizadorAutoguardado = setTimeout(() => {
      guardarBorradorAutomatico(false);
      hayCambios = false;
    }, 20000);

  });


setInterval(() => {

  if (hayCambios) {
    guardarBorradorAutomatico(false);
    hayCambios = false;
  }

}, 1200000);









  document.getElementById("guardarBorrador").addEventListener("click", () => {
        mostrarEstadoCarga("Guardando borrador de solicitud GRACIAS POR ESPERAR");
        guardarBorradorAutomatico(true);
        terminarEstadoCarga("Guardando borrador de solicitud GRACIAS POR ESPERAR");

    });





function setSelectValue(selectId, value) {
  const select = document.getElementById(selectId);
  if (!select) return;

  select.value = value;
  select.dispatchEvent(new Event("change"));
}

function restaurarTabla(data) {
 
  construirTodosLosEncabezados(); 

 


  const filas1 = data.__filas1 || 5;
  const filas1_1 = data.__filas1_1 || 5;
  const filas2 = data.__filas2 || 5;
  const filas3 = data.__filas3 || 5;
  const filasP = data.__filasP || 5;
  const filasC = data.__filasC || 5;
  const filas4 = data.__filas4 || 5;
  const filas5 = data.__filas5 || 5;
  
  
  const tbody = document.getElementById("tablaBody");
  const tbody1 = document.getElementById("tablaBody1_1"); 
  const tbody2 = document.getElementById("tablaBody2");
  const tbody3 = document.getElementById("tablaBody3");
  const tbodyP =document.getElementById("tablaBodyP");
  const tbodyC = document.getElementById("tablaCotizaciones"); 
  const tbody4 = document.getElementById("tablaBody4");
  const tbody5 = document.getElementById("tablaBody5");
/*
  const tbody6 = document.getElementById("tablaBody6");
 */
 
  tbody.innerHTML  = "";
  tbody1.innerHTML = "";
  tbody2.innerHTML = "";
  tbody3.innerHTML = "";
  tbodyP.innerHTML = "";
  
  tbodyC.innerHTML = "";

  tbody4.innerHTML = "";
  tbody5.innerHTML = "";
  /*
  tbody6.innerHTML = "";
  */



 // construirEncabezados("T1",columnasExtra?.T1 ?? []);

  for (let i = 1; i <= filas1; i++) {
    agregarFila();
  }
  for (let i = 1; i <= filas1_1; i++) {
    agregarFila1_1();
  }
  for (let i = 1; i <= filas2; i++) {
    agregarFila2();
  }
  for (let i = 1; i <= filas3; i++) {
    agregarFila3();

  }
  for (let i = 1; i <= filasP; i++) {
    agregarFilaP();

  }
  for (let i = 1; i <= filasC; i++) {
    agregarFilaC();
  }
  for (let i = 1; i <= filas4; i++) {
    agregarFila4();
  }
  for (let i = 1; i <= filas5; i++) {
    agregarFila5();
  }
  ocultarColumnasOriginales("T1", columnasExtra);
  ocultarColumnasOriginales("T1_1", columnasExtra);
  ocultarColumnasOriginales("T2", columnasExtra);
  ocultarColumnasOriginales("T3", columnasExtra);
  ocultarColumnasOriginales("TP", columnasExtra);
  ocultarColumnasOriginales("TC", columnasExtra);
  ocultarColumnasOriginales("T4", columnasExtra);
  ocultarColumnasOriginales("T5", columnasExtra);
  
  Object.keys(data).forEach(name => {
    if (name.includes("__filas")) return;
     if (!name.includes("R")) return; // solo campos de la tabla
    
     const campo = document.querySelector(`[name="${name}"]`);
    if (!campo) return;
   


    if (campo.type === "file") {
//    console.log("Archivo omitido:", name);
    return;
  }

  if (
    data[name] !== null &&
    typeof data[name] === "object"
  ) {
//    console.log("Objeto omitido:", name, data[name]);
    return;
  }

  if (name.startsWith("urlCotizacionAdquisicionG")) {

    /*alert(
        "NAME: " + name +
        "\nVALOR DATA: " + data[name] +
        "\nCAMPO ENCONTRADO: " + (campo ? "SI" : "NO")
    );
    */
}
    campo.value = data[name];
    
    if (campo.tagName === "TEXTAREA") {
      campo.style.height = "auto";
      campo.style.height = campo.scrollHeight + "px";
    }
  });




   document.querySelectorAll('[id^="nombrearchivo_TC"]').forEach(campo => {
         const url  = campo.dataset.compa;
         const name = campo.dataset.compa3;
         const nombre        =document.getElementById(name);
          
         
         campo.innerHTML = `
                   <a href="${data[url]}" target="_blank">
                             ${nombre.value}
                    </a>
`;     
   

});
document.querySelectorAll('[id^="nombrearchivo2_TC"]').forEach(campo => {
         const url  = campo.dataset.compa;
         const name = campo.dataset.compa3;
         const nombre        =document.getElementById(name);
          
         
         campo.innerHTML = `
                   <a href="${data[url]}" target="_blank">
                             ${nombre.value}
                    </a>
`;     
   

});




document
    .querySelectorAll(
        '[id^="nombreArchivoPlanos_T3R"]').forEach(campo => {
        const claveUrl =campo.dataset.compa;
        const claveNombre =campo.dataset.compa3;;
        const campoNombre =document.getElementById(claveNombre);
        if (!campo ||!campoNombre) {
            return;
        }
        const url =data[claveUrl] || "";

        const nombre =campoNombre.value || "";


        if (!url ||!nombre) {
            return;
        }


        campo.innerHTML = `
            <a
                href="${url}"
                target="_blank"
                rel="noopener noreferrer"
            >
                ${nombre}
            </a>
        `;
    });



  // generarNivel();
  // generarDependencia();
       
   document.querySelectorAll("#tablaBody5 [data-relleno]").forEach(campo => {

    const nombreOrigen = campo.dataset.relleno;

    const campoOrigen = document.querySelector(
        `[name="${nombreOrigen}"]`
    );

    if (!campoOrigen) return;

    campo.value = campoOrigen.value;

    if (campo.tagName === "TEXTAREA") {
        campo.style.height = "auto";
        campo.style.height = campo.scrollHeight + "px";
    }
});     
        
crearFilaTotalTabla4();
actualizarTotalesTabla4();

restaurarClavesTabla2(data);
actualizarOpcionesEspacios(data);
restaurarColoresRevision(data)
}


/*


//----------------------------------------------------------------------------------------------

document.getElementById("cargarBorrador").addEventListener("click", async () => {
//-------------------------- Borrador con  folio (Backend)   
  

  const folio = document.getElementById("folioInput").value.trim();
  //-----------------------------nuevo----------------
  const dependencia = document.getElementById("dependencia").value.trim();
   
  const tipoDeEquipamento = document.getElementById("tipoDeSolicitud").value.trim();

   if (!dependencia) {
    alert("⚠️ Ingresa una dependencia válida");
    return;
   }






try {
    const res = await fetch(direccionEnlace, {
      method: "POST",
      body: JSON.stringify({action: "cargarBorrador", dependencia, tipoDeEquipamento})
    });


    const json = await res.json();

    if (!json.success) {
      alert("⚠️ " + json.message);
      return;
    }

//----------------------------------------------------------------------------

  
//-------------BORRADOR LOCAL--------------------------------------------------  
//  const borrador = localStorage.getItem("borradorFormulario");
//  if (!borrador) {
//    alert("⚠️ No hay ningún borrador guardado");
//    return;
//  }

  
  //  (Datos locales)  const data = JSON.parse(borrador);



  const data =json.data;

  
  const form = document.getElementById("miFormulario");

  // Limpiar tabla
  const tbody = document.getElementById("tablaBody");
  const tbody2 = document.getElementById("tablaBody2");
  const tbody3 = document.getElementById("tablaBody3");
  const tbodyC = document.getElementById("tablaCotizaciones");
  const tbody4 = document.getElementById("tablaBody4");
  const tbody5 = document.getElementById("tablaBody5");


  tbody.innerHTML = "";
  tbody2.innerHTML = "";
  tbody3.innerHTML = "";
  tbodyC.innerHTML = "";
  tbody4.innerHTML = "";
  tbody5.innerHTML = "";

  // Reconstruir filas
//  const filas = data.__filas || 10;
//  for (let i = 1; i <= filas; i++) {
//    agregarFila();
//  }
  
      folioActual = folio;
      edicionActual=data.edicion;
// Restaurar selects encadenados


// folioValor.value=data.folio;
setSelectValue("dependencia", data.dependencia);

Object.keys(data).forEach(name => {
                          if (name.includes("__filas")) return;
                          if (name.includes("R")) return; //quitamos los campos de la tabla
                          if(name.includes("secretaria")) return;
                          if(name.includes("direccion")) return; 
                          if(name.includes("nivel")) return; 
                         // if(name.includes("dependencia")) return; 
                          const campo = document.querySelector(`[name="${name}"]`);
                          if (!campo) return;
                          
    campo.value = data[name];

    if (campo.tagName === "TEXTAREA") {
      campo.style.height = "auto";
      campo.style.height = campo.scrollHeight + "px";
    }
  });




      
      // ⬇️ Ahora sí, restaurar la tabla
      restaurarTabla(data);
      
      document.querySelectorAll(".check-verificacion").forEach(check => {

    if (data.hasOwnProperty(check.name)) {
        check.checked = data[check.name] === true;
    }

});


      document.querySelectorAll("#tablaBody tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
      });
      document.querySelectorAll("#tablaBody2 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
      });
      document.querySelectorAll("#tablaBody3 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
      });
      document.querySelectorAll("#tablaBody4 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
      });
      document.querySelectorAll("#tablaBody5 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
      });

      //    }, 0);
//  }, 0);
//  }, 0);
  alert("📂 Borrador cargado correctamente");
} catch (e) {
    alert("⚠️ Error de conexión al cargar el borrador");
}
  
});


document.getElementById("cargarRespuesta").addEventListener("click", async () => {
//-------------------------- Borrador con  folio (Backend)   
  
  const folio = document.getElementById("folioInput").value.trim();
  
  //-----------------------------nuevo----------------
  const dependencia = document.getElementById("dependencia").value.trim();
   
  const tipoDeEquipamento = document.getElementById("tipoDeSolicitud").value.trim();


  if (!dependencia) {
    alert("⚠️ Ingresa una dependencia válida");
    return;
   }

  //-------------------------------------------------------------

  try {
    const res = await fetch(direccionEnlace, {
      method: "POST",
      body: JSON.stringify({action: "cargarRespuesta", dependencia,tipoDeEquipamento})
    });


    const json = await res.json();

    if (!json.success) {
      alert("⚠️ " + json.message);
      return;
    }

//----------------------------------------------------------------------------

  
//-------------BORRADOR LOCAL--------------------------------------------------  
//  const borrador = localStorage.getItem("borradorFormulario");
//  if (!borrador) {
//    alert("⚠️ No hay ningún borrador guardado");
//    return;
//  }

  
  //  (Datos locales)  const data = JSON.parse(borrador);



  const data =json.data;

  
  const form = document.getElementById("miFormulario");

  // Limpiar tabla
  const tbody = document.getElementById("tablaBody");
  const tbody2 = document.getElementById("tablaBody2");
  const tbody3 = document.getElementById("tablaBody3");
  const tbodyC = document.getElementById("tablaCotizaciones");
  const tbody4 = document.getElementById("tablaBody4");
  const tbody5 = document.getElementById("tablaBody5");
tbody.innerHTML = "";
  tbody2.innerHTML = "";
  tbody3.innerHTML = "";
  tbodyC.innerHTML = "";
  tbody4.innerHTML = "";
  tbody5.innerHTML = "";

  // Reconstruir filas
//  const filas = data.__filas || 10;
//  for (let i = 1; i <= filas; i++) {
//    agregarFila();
//  }

folioActual=folio;
edicionActual=data.edicion;
numerodeEnvio=data.numeroEnvio;


// Restaurar selects encadenados
 

//     setSelectValue("dependencia", data.dependencia);


Object.keys(data).forEach(name => {
                          if (name.includes("__filas")) return;
                          if (name.includes("R")) return; //quitamos los campos de la tabla
                          if(name.includes("secretaria")) return;
                          if(name.includes("direccion")) return; 
                          if(name.includes("nivel")) return; 
 //                         if(name.includes("dependencia")) return; 
                          const campo = document.querySelector(`[name="${name}"]`);
                          if (!campo) return;                     

                            campo.value = data[name];

    if (campo.tagName === "TEXTAREA") {
      campo.style.height = "auto";
      campo.style.height = campo.scrollHeight + "px";
    }
  });




      
      // ⬇️ Ahora sí, restaurar la tabla
      restaurarTabla(data);

      document.querySelectorAll(".check-verificacion").forEach(check => {

    if (data.hasOwnProperty(check.name)) {
        check.checked = data[check.name] === true;
    }

});


      document.querySelectorAll("#tablaBody tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
      });
      document.querySelectorAll("#tablaBody2 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
      });
      document.querySelectorAll("#tablaBody3 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
      });
      document.querySelectorAll("#tablaBody4 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
      });
      document.querySelectorAll("#tablaBody5 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
      });


      //    }, 0);
//  }, 0);
// }, 0);
  alert("📂 Respuesta cargada correctamente");
} catch (e) {
    alert("⚠️ Error de conexión al cargar la respuesta");
}
  
});


*/

//----------------------------------------------------------------------------------------------










//Guardado de Datos    
  
 const form = document.getElementById("miFormulario");
 const aviso = document.getElementById("aviso");   



document.getElementById("Enviar").addEventListener("click", async function(e) {
   
//document.getElementById("Enviar").addEventListener("submit", function(e){
                    e.preventDefault();
                //if (!this.checkValidity()) {
                //    this.reportValidity(); // muestra mensajes
                //    return;  
               // }
                 const confirmar = confirm("¿Estás seguro de que deseas enviar el formulario?");

                if (!confirmar) {
                  // ❌ Usuario canceló
                  return;
                }
       //**
       
mostrarEstadoCarga("Enviando las observaciones de la solicitud GRACIAS POR ESPERAR...");


//const formData = new FormData(this);

const formData = new FormData(form);

  const data = {};

const selectsTexto = [
                    //  "secretaria",
                    //  "direccion",
                    //  "nivel",
                      "dependencia"
                ];
                selectsTexto.forEach(id => {
                        const select = document.getElementById(id);
                        if (select && select.selectedIndex >= 0) {
                        formData.set(id, select.options[select.selectedIndex].value);
                        }
                });
                aviso.textContent = " ";

  

  for (const [key, value] of formData.entries()) {
     
    if (!(value instanceof File)) {
        data[key] = value;
        continue;
    }

    if (value.size === 0) {
        data[key] = "";
        continue;
    }

    const base64 = await new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(value);
    });


    data[key] = {
        nombre: value.name,
        tipo: value.type,
        contenido: base64
    };
    
}



data.dependenciaT = document.getElementById("dependencia").options[
    document.getElementById("dependencia").selectedIndex
].text;

  // Guardamos también el número de filas actuales

data.__filas1 =
    document.querySelectorAll(
        "#tablaBody tr:not(.ejemplo)"
    ).length;

data.__filas1_1 =
    document.querySelectorAll(
        "#tablaBody1_1 tr:not(.ejemplo)"
    ).length;

data.__filas2 =
    document.querySelectorAll(
        "#tablaBody2 tr:not(.ejemplo)"
    ).length;

data.__filas3 =
    document.querySelectorAll(
        "#tablaBody3 tr:not(.ejemplo)"
    ).length;

data.__filasC =
    document.querySelectorAll(
        "#tablaCotizaciones tr:not(.ejemplo)"
    ).length;

data.__filasP =
    document.querySelectorAll(
        "#tablaBodyP tr:not(.ejemplo)"
    ).length;

data.__filas4 =
    document.querySelectorAll(
        "#tablaBody4 tr:not(.ejemplo):not(#filaTotalTabla4)"
    ).length;

data.__filas5 =
    document.querySelectorAll(
        "#tablaBody5 tr:not(.ejemplo)"
    ).length;


//  data.__filas1 = document.querySelectorAll("#tablaBody tr").length;
//  data.__filas2 = document.querySelectorAll("#tablaBody2 tr").length;
//  data.__filas3 = document.querySelectorAll("#tablaBody3 tr").length;
//  data.__filasC = document.querySelectorAll("#tablaCotizaciones tr").length;
//  data.__filas4 = document.querySelectorAll("#tablaBody4 tr").length;
//  data.__filas5 = document.querySelectorAll("#tablaBody5 tr").length;



  data.__folio = folioActual;
  data.__envioDependencia = false;
  data.edicion=true;
  data.numeroEnvio=numerodeEnvio+1;
  data.existenciaCotizaciones=ExistenciaDeCotizaciones;
  data.existenciaCotizaciones_T4=ExistenciaDeCotizaciones_T4;
  
  data.existenciaCotizaciones2=ExistenciaDeCotizacionesA2;
  data.existenciaCotizaciones2_T4=ExistenciaDeCotizacionesA2_T4;

  /*
   alert("Revision data.existenciaCotizaciones:"+data.existenciaCotizaciones);
  alert("Revision data.existenciaCotizaciones_T4:"+data.existenciaCotizaciones_T4);
  
  alert("Revision data.existenciaCotizaciones2 :"+ data.existenciaCotizaciones2);
  alert("Revision data.existenciaCotizaciones2_T4 :"+data.existenciaCotizaciones2_T4);
*/ 
formData.append(
    "payload",
    JSON.stringify({
        action: "EnviarFormulario",
        data
    })
);  



document.querySelectorAll(".check-verificacion").forEach(check => {

    data[check.name] = check.checked;

});





try {


/*
    const res = await fetch(direccionEnlace, {
        method: "POST",
        body: formData
        */

const partes = dividirData(data);

const res = await fetch(direccionEnlace, {
    method: "POST",
    body: JSON.stringify({
        action: "EnviarFormulario",
           json1: partes[0],
           json2: partes[1],
           json3: partes[2],
           json4: partes[3],
           json5: partes[4],   
           json6: partes[5],
           json7: partes[6],
           json8:partes[7],
           json9:partes[8],
           json10:partes[9],
           json11: partes[10],
           json12: partes[11],
           json13: partes[12],
           json14: partes[13],
           json15: partes[14],   
           json16: partes[15],
           json17: partes[16],
           json18:partes[17],
           json19:partes[18],
           json20:partes[19]
    })
});
/*
const res = await fetch(direccionEnlace, {
      method: "POST",
      body: JSON.stringify({action: "EnviarFormulario", data})   


    });
*/



 



    const json = await res.json();

   


    if (json.success) {
        terminarEstadoCarga("Cargando solicitud por folio");
        folioCargado = false;
        if(numerodeEnvio==2){
        alert(`✅ Tus observaciones han sido correctamente Enviadas. Tu folio es: ${folioActual}`);

        }else{ 
          alert(`✅ Las observaciones han sido actualizadas. Te recordamos que el folio es: ${folioActual}`);

        }
        aviso.textContent = "✅ La dependencia ya puede corregir el formato";
        aviso.style.color = "green";

        form.reset();

    } else {
        terminarEstadoCarga("Guardando borrador de solicitud GRACIAS POR ESPERAR");
        alert("⚠️ Error al enviar los datos: " + json.message);

    }

} catch (e) {
    terminarEstadoCarga("Guardando borrador de solicitud GRACIAS POR ESPERAR");
    console.error(e);
    alert("⚠️ Error de conexión: " + e.message);

}

  });


  

document.getElementById("cargarAnio").addEventListener("click", async () => {
   
  mostrarEstadoCarga("cargando el año de los encabezados de la tabla de matricula, GRACIAS POR ESPERAR");
        
        
  const data = {};





data.anio = document.getElementById("encabezados").value;



try {


const res = await fetch(direccionEnlace, {
      method: "POST",
      body: JSON.stringify({action: "ActualizarAnio", data})   


    });




 



    const json = await res.json();


        if (json.success) {
                           terminarEstadoCarga("Guardando borrador de solicitud GRACIAS POR ESPERAR");
                           alert("✅ Año actualizado correctamente");

        } else {
           alert("⚠️ " + json.message);
        
        } 
 
    } catch (e) {

        console.error(e);
        
         alert("⚠️ Error de conexión: " + e.message);
    
}

});



 window.onload = async function () {

      const res = await fetch(direccionEnlace,{
             method:"POST",
             body: JSON.stringify({
              action:"ObtenerConfiguracion"
             })
       });


      const config = await res.json();
      columnasExtra = config.columnas ?? {};
      let encabezados=config.encabezados;


      const foliosNuevos = new Map(
                              JSON.parse(config.foliosNuevos || "[]")
                           );

                   for (const objeto of foliosNuevos.values()) {

                                          mapaFolios.set(objeto.folio, {
                                                           dependencia: objeto.dependencia,
                                                           tipoDeBien: objeto.tipoDeBien
                                          });

                   }

      /*      
      let foliosNuevos=new Map(JSON.parse(config.foliosNuevos));
      mapaFoliosSO=new Map([...mapaFoliosSO, ...foliosNuevos]);
      const mapaFolios = new Map(
          [...mapaFoliosSO].sort(([, a], [, b]) =>
                     a.dependencia.localeCompare(b.dependencia, "es", {
                      sensitivity: "base",
                      numeric: true
             })
            )
        );
*/
      const opciones= [
                       ...new Set(
                         [...mapaFolios.values()]
                                     .map(obj => obj.dependencia)
                        )
                        ] ;


            opciones.forEach(value => {
            const option = document.createElement("option");
             option.value = value;
             option.textContent = value;
             dependenciaInput.appendChild(option);
              });
      document.getElementById("UsuariosHAnio1").textContent = encabezados.encabezado1;
      document.getElementById("UsuariosMAnio1").textContent = encabezados.encabezado2;
      document.getElementById("UsuariosHAnio2").textContent = encabezados.encabezado3;
      document.getElementById("UsuariosMAnio2").textContent = encabezados.encabezado4;
      document.getElementById("UsuariosHAnio3").textContent = encabezados.encabezado5;
      document.getElementById("UsuariosMAnio3").textContent = encabezados.encabezado6;
      document.getElementById("UsuariosHAnio1Obs").textContent = encabezados.encabezado1;
      document.getElementById("UsuariosMAnio1Obs").textContent = encabezados.encabezado2;
      document.getElementById("UsuariosHAnio2Obs").textContent = encabezados.encabezado3;
      document.getElementById("UsuariosMAnio2Obs").textContent = encabezados.encabezado4;
      document.getElementById("UsuariosHAnio3Obs").textContent = encabezados.encabezado5;
      document.getElementById("UsuariosMAnio3Obs").textContent = encabezados.encabezado6;
    


      document.getElementById("UsuariosHAnio4").textContent = encabezados.encabezado13;
      document.getElementById("UsuariosMAnio4").textContent = encabezados.encabezado14;
      document.getElementById("UsuariosHAnio5").textContent = encabezados.encabezado15;
      document.getElementById("UsuariosMAnio5").textContent = encabezados.encabezado16;
    
      document.getElementById("UsuariosHAnio4Obs").textContent = encabezados.encabezado13;
      document.getElementById("UsuariosMAnio4Obs").textContent = encabezados.encabezado14;
      document.getElementById("UsuariosHAnio5Obs").textContent = encabezados.encabezado15;
      document.getElementById("UsuariosMAnio5Obs").textContent = encabezados.encabezado16;
    

       
      document.getElementById("UsuariosAHAnio1").textContent = encabezados.encabezado7;
      document.getElementById("UsuariosAMAnio1").textContent = encabezados.encabezado8;
      document.getElementById("UsuariosAHAnio2").textContent = encabezados.encabezado9;
      document.getElementById("UsuariosAMAnio2").textContent = encabezados.encabezado10;
      document.getElementById("UsuariosAHAnio3").textContent = encabezados.encabezado11;
      document.getElementById("UsuariosAMAnio3").textContent = encabezados.encabezado12,
    
      document.getElementById("UsuariosAHAnio1Obs").textContent = encabezados.encabezado7;
      document.getElementById("UsuariosAMAnio1Obs").textContent = encabezados.encabezado8;
      document.getElementById("UsuariosAHAnio2Obs").textContent = encabezados.encabezado9;
      document.getElementById("UsuariosAMAnio2Obs").textContent = encabezados.encabezado10;
      document.getElementById("UsuariosAHAnio3Obs").textContent = encabezados.encabezado11;
      document.getElementById("UsuariosAMAnio3Obs").textContent = encabezados.encabezado12;


      document.getElementById("UsuariosAHAnio4").textContent = encabezados.encabezado17;
      document.getElementById("UsuariosAMAnio4").textContent = encabezados.encabezado18;
      document.getElementById("UsuariosAHAnio5").textContent = encabezados.encabezado19;
      document.getElementById("UsuariosAMAnio5").textContent = encabezados.encabezado20;
    
      document.getElementById("UsuariosAHAnio4Obs").textContent = encabezados.encabezado17;
      document.getElementById("UsuariosAMAnio4Obs").textContent = encabezados.encabezado18;
      document.getElementById("UsuariosAHAnio5Obs").textContent = encabezados.encabezado19;
      document.getElementById("UsuariosAMAnio5Obs").textContent = encabezados.encabezado20;
      await obtenerColumnasExtra();
      await cargarCorreosExtra();
};


const formulario = document.getElementById("miFormulario");

let campoMoviendo = null;
let offsetX = 0;
let offsetY = 0;


// =======================
// AMPLIAR AL ENTRAR
// =======================

formulario.addEventListener("focusin", function (e) {

    const campo = e.target;

    if (!campo.matches(".expandible")) return;

    campo.classList.add("campo-ampliado");
    campo.classList.remove("ventanaFormulario");


    let leyenda = document.querySelector(
        `.leyenda-textarea[data-campo="${campo.name}"]`
    );

    if (!leyenda) {

        leyenda = document.createElement("div");

        leyenda.className = "leyenda-textarea";
        leyenda.dataset.campo = campo.name;

        leyenda.textContent =
            campo.getAttribute("aria-label") || "Campo";

        document.body.appendChild(leyenda);
    }


    const rect = campo.getBoundingClientRect();

    leyenda.style.left = rect.left + "px";
    leyenda.style.top = (rect.top - 32) + "px";
});



// =======================
// RESTAURAR AL SALIR
// =======================

formulario.addEventListener("focusout", function (e) {

    const campo = e.target;

    if (!campo.matches(".expandible")) return;


    campo.classList.remove("campo-ampliado");
    campo.classList.add("ventanaFormulario");


    const leyenda = document.querySelector(
        `.leyenda-textarea[data-campo="${campo.name}"]`
    );

    if (leyenda) {
        leyenda.remove();
    }


    campo.style.left = "";
    campo.style.top = "";


    requestAnimationFrame(() => {

        campo.style.height = "auto";
        campo.style.height = campo.scrollHeight + "px";

    });
});



// =======================
// INICIAR MOVIMIENTO
// CTRL + CLIC
// =======================

formulario.addEventListener("mousedown", function (e) {

    const campo = e.target;

    if (!campo.matches(".expandible")) return;

    if (!campo.classList.contains("campo-ampliado")) return;

    if (!e.ctrlKey) return;


    campoMoviendo = campo;


    const rect = campo.getBoundingClientRect();

    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;


    campo.style.cursor = "grabbing";

    e.preventDefault();
});



// =======================
// MOVER
// =======================

document.addEventListener("mousemove", function (e) {

    if (!campoMoviendo) return;


    const left = e.clientX - offsetX;
    const top = e.clientY - offsetY;


    campoMoviendo.style.left = left + "px";
    campoMoviendo.style.top = top + "px";


    const leyenda = document.querySelector(
        `.leyenda-textarea[data-campo="${campoMoviendo.name}"]`
    );


    if (leyenda) {

        leyenda.style.left = left + "px";
        leyenda.style.top = (top - 32) + "px";

    }

});



// =======================
// TERMINAR MOVIMIENTO
// =======================

document.addEventListener("mouseup", function () {

    if (!campoMoviendo) return;


    campoMoviendo.style.cursor = "";

    campoMoviendo = null;

});








function dividirData(data, partes = 8) {

    const json = JSON.stringify(data);

    const tam = Math.ceil(json.length / partes);

    const resultado = [];

    for (let i = 0; i < partes; i++) {
        resultado.push(
            json.substring(i * tam, (i + 1) * tam)
        );
    }

    return resultado;
}

document.getElementById("convertirSolicitudes").addEventListener("click", async () => {
    mostrarEstadoCarga("cargando la base de solicitudes del PIDN a la base de borradores, GRACIAS POR ESPERAR");
    if (!confirm("¿Deseas convertir las solicitudes en borradores?")) {
        return;
    }

    try {

        const res = await fetch(direccionEnlace,{
            method:"POST",
            body: JSON.stringify({
                action:"convertirSolicitudes"
            })
        });

        const json = await res.json();

        if(json.success){
            terminarEstadoCarga("cargando el año de los encabezados de la tabla de matricula, GRACIAS POR ESPERAR");
            alert("✅ " + json.message);
        }else{
            alert("⚠️ " + json.message);
        }

    }catch(e){

        console.error(e);
        alert("Error: "+e.message);

    }

});


let fdnImportado = null;











document.getElementById("cargarFDN").addEventListener("click", async function () {
              let tipoDeSolicitud= document.getElementById("tipoDeSolicitud").value.trim();
              let dependencia=document.getElementById("dependencia").value.trim();
              let dependenciaF=siglasDependencias.get(dependencia); 
              const direccionFDN = document
            .getElementById("direccionFDN")
            .value.trim();
        const folioFDN = document
            .getElementById("folioFDN")
            .value.trim();
        if (!folioFDN && (!dependencia || !dependenciaF || !tipoDeSolicitud)) {

                      alert("Selecciona la dependencia y el tipo de solicitud");
               return;

         }

         if (!direccionFDN && folioFDN) {

                     alert("Ingresa la dirección del FDN en Drive");
                     return;

         }

        const mensaje = direccionFDN
                          ? folioFDN
                          ? "¿Deseas importar el FDN y reemplazar el borrador si existe?"
                           : "¿Deseas importar el FDN con un folio nuevo?"
                          : "¿Deseas generar un folio nuevo?";

       if (!confirm(mensaje)) return;

        const resultado = document
            .getElementById("resultadoFDN");

        fdnImportado = null;
        resultado.textContent = "";

        this.disabled = true;

        mostrarEstadoCarga("Cargando FDN desde Drive");
         
        try {

            const res = await fetch(direccionEnlace, {

                method: "POST",

                body: JSON.stringify({

                    action: "cargarFDN",
                    direccionFDN: direccionFDN,
                    folioFDN:folioFDN,
                    dependencia:dependencia,
                    dependenciaF:dependenciaF,
                    tipoDeSolicitudF:tipoDeSolicitud

                })

            });

            const json = await res.json();

            if (!res.ok || !json.success) {

                throw new Error(
                    json.message || "No se pudo cargar el FDN"
                );

            }



            const data = json.data;

if (!data || !data.__folio) {
    throw new Error("No se recibieron correctamente los datos del FDN");
}

fdnImportado = data;

// Incorporar el folio al mapa del frontend

mapaFolios.set(data.__folio, {
    dependencia: data.dependencia,
    tipoDeBien: data.tipoDeSolicitud
});

// Mostrar el resultado

resultado.textContent =
    json.message + " | Folio: " + data.__folio;

// Si solamente generamos un folio, no reconstruimos las tablas
cargarFoliosPorDependencia(data.dependencia);
document.getElementById("folioSeleccionado").value =data.__folio;
if (!direccionFDN) {
    alert(json.message);
    return;
}

// Actualizar el objeto utilizado para exportar el FDN

objetoFDNCargado = JSON.parse(JSON.stringify(data));

// Reconstruir el formulario

cargarDatosPorFolio(
    data.dependencia,
    data.tipoDeSolicitud,
    data.__folio,
    data
);

// Seleccionar el folio correspondiente

document.getElementById("folioSeleccionado").value = data.__folio;
       




/*
            fdnImportado = json.data;

            resultado.textContent =
                "FDN cargado: " + fdnImportado.nombre +
                " | Pestañas encontradas: " +
                fdnImportado.pestanas
                    .map(pestana => pestana.nombre)
                    .join(", ");
*/
            alert("✅ FDN cargado correctamente");

        } catch (error) {

            alert("Error: " + error.message);

        } finally {

            terminarEstadoCarga();

            this.disabled = false;

        }

    });









const filtrosActivos = new WeakMap();

function activarFiltrosExcel(tabla) {

    if (!filtrosActivos.has(tabla)) {
        filtrosActivos.set(tabla, {});
    }

    const encabezados = tabla.querySelectorAll("thead th");

//    encabezados.forEach((th, indiceColumna) => {

        encabezados.forEach(th => {

    
    const identificadorColumna = th.dataset.columna;

    if (!identificadorColumna) return;

    if (th.style.display === "none") return;



        if (th.querySelector(".boton-filtro")) return;

        th.classList.add("filtro-th");

        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "boton-filtro";
        boton.textContent = "▼";

        const menu = document.createElement("div");
        menu.className = "menu-filtro";

        menu.innerHTML = `
            <input
                type="text"
                class="buscar-filtro"
                placeholder="Buscar..."
            >

            <label>
                <input
                    type="checkbox"
                    class="seleccionar-todo"
                    checked
                >
                Seleccionar todo
            </label>

            <div class="lista-valores-filtro"></div>

            <div class="acciones-filtro">
                <button type="button" class="aplicar-filtro">
                    Aplicar
                </button>

                <button type="button" class="limpiar-filtro">
                    Limpiar
                </button>
            </div>
        `;

        th.appendChild(boton);
        th.appendChild(menu);

        boton.addEventListener("click", e => {

            e.stopPropagation();

            document.querySelectorAll(".menu-filtro")
                .forEach(m => {
                    if (m !== menu) {
                        m.style.display = "none";
                    }
                });

            cargarValoresFiltro(
                tabla,
                identificadorColumna,
                menu
            );

            menu.style.display =
                menu.style.display === "block"
                    ? "none"
                    : "block";
        });

        menu.addEventListener("click", e => {
            e.stopPropagation();
        });

        const buscador =
            menu.querySelector(".buscar-filtro");

        buscador.addEventListener("input", () => {

            const texto =
                buscador.value
                    .toLowerCase()
                    .trim();

            menu.querySelectorAll(".item-filtro")
                .forEach(item => {

                    item.style.display =
                        item.textContent
                            .toLowerCase()
                            .includes(texto)
                            ? "block"
                            : "none";
                });
        });

        const seleccionarTodo =
            menu.querySelector(".seleccionar-todo");

        seleccionarTodo.addEventListener("change", () => {

            menu.querySelectorAll(".valor-filtro")
                .forEach(check => {
                    check.checked =
                        seleccionarTodo.checked;
                });
        });

        menu.querySelector(".aplicar-filtro")
            .addEventListener("click", () => {

                guardarFiltroColumna(
                    tabla,
                    identificadorColumna,
                    menu
                );

                aplicarTodosLosFiltros(tabla);

                menu.style.display = "none";
            });

        menu.querySelector(".limpiar-filtro")
            .addEventListener("click", () => {

                const filtros =
                    filtrosActivos.get(tabla);

                delete filtros[identificadorColumna];

                boton.classList.remove("filtro-activo");

                aplicarTodosLosFiltros(tabla);

                menu.style.display = "none";
            });
    });
}


function cargarValoresFiltro(
    tabla,
    identificadorColumna,
    menu
) {

    const valores = new Set();

    tabla.querySelectorAll("tbody tr:not(.fila-total)")
        .forEach(fila => {

            const valor =
                obtenerValorCelda(
                    fila,
                    identificadorColumna
                );

            if (valor !== "") {
                valores.add(valor);
            }
        });

    const lista =
        menu.querySelector(
            ".lista-valores-filtro"
        );

    lista.innerHTML = "";

    const filtros =
        filtrosActivos.get(tabla);

    const filtroActual =
        filtros[identificadorColumna];

    [...valores]
        .sort((a, b) =>
            a.localeCompare(
                b,
                "es",
                { numeric: true }
            )
        )
        .forEach(valor => {

            const label =
                document.createElement("label");

            label.className =
                "item-filtro";

            const check =
                document.createElement("input");

            check.type = "checkbox";
            check.className = "valor-filtro";
            check.value = valor;

            if (filtroActual) {

                check.checked =
                    filtroActual.has(valor);

            } else {

                check.checked = true;
            }

            label.appendChild(check);

            label.appendChild(
                document.createTextNode(
                    " " + valor
                )
            );

            lista.appendChild(label);
        });

    menu.querySelector(".buscar-filtro")
        .value = "";
}


function guardarFiltroColumna(
    tabla,
    identificadorColumna,
    menu
) {

    const seleccionados =
        new Set(
            [...menu.querySelectorAll(
                ".valor-filtro:checked"
            )].map(check => check.value)
        );

    const total =
        menu.querySelectorAll(
            ".valor-filtro"
        ).length;

    const filtros =
        filtrosActivos.get(tabla);

    const boton =
        menu.parentElement
            .querySelector(".boton-filtro");

    if (
        seleccionados.size === total
    ) {

        delete filtros[identificadorColumna];

        boton.classList.remove(
            "filtro-activo"
        );

    } else {

        filtros[identificadorColumna] =
            seleccionados;

        boton.classList.add(
            "filtro-activo"
        );
    }
}


function aplicarTodosLosFiltros(tabla) {

    const filtros =
        filtrosActivos.get(tabla);

    tabla.querySelectorAll("tbody tr:not(.fila-total)")
        .forEach(fila => {

            let mostrar = true;

            for (
                const [indice, valores]
                of Object.entries(filtros)
            ) {
/*
                const valor =
                    obtenerValorCelda(
                        fila,
                        Number(indice)
                    );
*/

            const valor = obtenerValorCelda(
                                  fila,
                                  indice
                           );

                if (!valores.has(valor)) {

                    mostrar = false;
                    break;
                }
            }

            fila.style.display =
                mostrar
                    ? ""
                    : "none";
        });

         if (tabla.classList.contains("Tabla4")) {
        actualizarTotalesTabla4();
    }
}


/* function obtenerValorCelda(
    fila,
    indiceColumna
) {

    const celda =
        fila.children[indiceColumna];

    if (!celda) return "";

*/
function obtenerValorCelda(fila, identificadorColumna) {

    const celda = Array.from(fila.cells).find(
        td => td.dataset.columna === identificadorColumna
    );

    if (!celda) return "";




    const campo =
        celda.querySelector(
            "input, textarea, select"
        );

    if (campo) {

        if (campo.tagName === "SELECT") {

            const opcion =
                campo.options[
                    campo.selectedIndex
                ];

            return opcion
                ? opcion.text.trim()
                : "";
        }

        return campo.value.trim();
    }

    return celda.textContent.trim();
}




document.addEventListener(
    "DOMContentLoaded",
    () => {

        document.querySelectorAll(
            ".Tabla1, " +
            ".Tabla2, " +
            ".Tabla3, " +
            ".Tabla4, " +
            ".Tabla5, " +
            ".TablaCotizaciones"
        )
        .forEach(tabla => {
            activarFiltrosExcel(tabla);
        });
    }
);



//------------------------------------------------Test Observaciones---------------------------------------------------

//********************


//******************* 


//******************** 

function crearFieldsetObservacion(campo, tipo) {

    // Guardamos exactamente dónde estaba
    campo.popupOriginal = {
        padre: campo.parentElement,
        siguiente: campo.nextSibling,

        // Recordamos estas clases para restaurarlas
        teniaPaso: campo.classList.contains("paso"),
        teniaVentana:
            campo.classList.contains("ventanaFormulario")
    };


    const fieldset = document.createElement("fieldset");

    fieldset.classList.add(
        "fieldset-observacion",
        tipo
    );


    const legend = document.createElement("legend");

    legend.textContent =
        campo.getAttribute("aria-label") ||
        (tipo === "fieldset-O"
            ? "Observación"
            : "Duda");


    fieldset.appendChild(legend);


    // Mostrar el campo
    campo.classList.remove(
        "paso",
        "ventanaFormulario",
        "campo-ampliadoO",
        "campo-ampliadoD"
    );

    campo.classList.add(
        "campo-observacion-flotante"
    );


    fieldset.appendChild(campo);

    document.body.appendChild(fieldset);
}



function cerrarFieldsetsObservacion() {

    document
        .querySelectorAll(".fieldset-observacion")
        .forEach(fieldset => {

            const campo =
                fieldset.querySelector(
                    ".campo-observacion-flotante"
                );

            if (!campo) {
                fieldset.remove();
                return;
            }


            const original =
                campo.popupOriginal;


            campo.classList.remove(
                "campo-observacion-flotante"
            );


            if (original) {

                // Restaurar las clases que tenía originalmente
                if (original.teniaPaso) {
                    campo.classList.add("paso");
                } else {
                    campo.classList.remove("paso");
                }


                if (original.teniaVentana) {
                    campo.classList.add(
                        "ventanaFormulario"
                    );
                } else {
                    campo.classList.remove(
                        "ventanaFormulario"
                    );
                }


                // Regresar exactamente al lugar donde estaba
                if (
                    original.siguiente &&
                    original.siguiente.parentNode ===
                        original.padre
                ) {

                    original.padre.insertBefore(
                        campo,
                        original.siguiente
                    );

                } else {

                    original.padre.appendChild(campo);
                }


                delete campo.popupOriginal;
            }


            fieldset.remove();
        });
}

document.addEventListener("click", function (e) {

    const boton =
        e.target.closest(".abrir-observaciones");

    if (!boton) return;


    const Obs =
        document.querySelector(
            `[name="${boton.dataset.observacion}"]`
        );

    const Duda =
        document.querySelector(
            `[name="${boton.dataset.duda}"]`
        );


    if (!Obs || !Duda) return;


    // Si había otras observaciones abiertas,
    // primero las cerramos
    cerrarFieldsetsObservacion();


    // Crear los dos fieldsets
    crearFieldsetObservacion(
        Obs,
        "fieldset-O"
    );

    crearFieldsetObservacion(
        Duda,
        "fieldset-D"
    );

});

document.addEventListener("click", function (e) {

    // Si acabamos de presionar el botón
    // Observaciones, no cerramos.
    if (
        e.target.closest(".abrir-observaciones")
    ) {
        return;
    }


    // Si presionamos dentro de cualquiera
    // de los fieldsets, tampoco cerramos.
    if (
        e.target.closest(".fieldset-observacion")
    ) {
        return;
    }


    cerrarFieldsetsObservacion();

});











//-----------------------------------------------------------------------------------------------------------------





document
    .getElementById("exportarExcel")
    .addEventListener("click", async function () {
        mostrarEstadoCarga("Creando FDN a su version de excel, GRACIAS POR ESPERAR");
        const folio =
            document
                .getElementById("folioInput")
                .value
                .trim();
        const dependencia =
            document
                .getElementById("dependencia")
                .value
                .trim();        
         const numerodeEnvio =
            document
                .getElementById("Envio")
                .value
                .trim();
        const equipamento =document
                .getElementById("tipoDeSolicitud")
                .value
                .trim();       

        if (!folio||!dependencia || !numerodeEnvio) {
            alert("Favor de cargar el folio de la dependencia a la que se le requiere su formato final de excel");
            return;
        }

        if (!objetoFDNCargado) {
                        alert("Primero carga una solicitud para generar el FDN.");
                        return;
        }

        try {

            const respuesta = await fetch(direccionEnlace, {

                method: "POST",

               /* body: JSON.stringify({
                    action: "exportarExcel",
                    folio: folio,
                    dependencia:dependencia,
                    numerodeEnvio:numerodeEnvio,

                })
              */
             body: JSON.stringify({
                       action: "exportarExcel",
                       folio: folio,
                       dependencia: dependencia, 
                       numerodeEnvio: numerodeEnvio,
                       data: objetoFDNCargado
                 })
            });

            const resultado =
                await respuesta.json();


            if (!resultado.success) {
                throw new Error(
                    resultado.message ||
                    "No se pudo crear el Excel."
                );
            }
            terminarEstadoCarga("cargando el año de los encabezados de la tabla de matricula, GRACIAS POR ESPERAR");
             const linkExcel =
                 document.getElementById("FDN_EXCEL");
             
             linkExcel.href =
                 resultado.data.url;
             
             /*linkExcel.target =
                 "_blank";
             
             linkExcel.rel =
                 "noopener noreferrer";
             */
             linkExcel.textContent =
                 `FDN-${dependencia}_${equipamento}`;

//            window.open(
//                resultado.data.url,
//                "_blank"
//            );

        } catch (error) {

            console.error(error);

            alert(
                "Error al crear el Excel:\n" +
                error.message
            );
        }

    });








