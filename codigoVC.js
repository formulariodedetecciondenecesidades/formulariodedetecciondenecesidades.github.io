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
const tbody  = document.getElementById("tablaBody");
const tbody1 = document.getElementById("tablaBody1_1");
const tbody2 = document.getElementById("tablaBody2");
const tbody3 = document.getElementById("tablaBody3");
const tbodyP = document.getElementById("tablaBodyP");
const tbody4 = document.getElementById("tablaBody4");
const tbodyC = document.getElementById("tablaCotizaciones");
const tbody5 = document.getElementById("tablaBody5");
const tbody7 = document.getElementById("tablaBody7");

//--------------------------------------------------Para el Guardado de las URL-------------------------------------------------------



let urlCotizacionesActuales={};
let nombresCotizacionesActuales = {};


//---------------------colores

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






//------------------------------------Construccion de tabla--------------------------


                       //----------------------------------Funciones para crear filas---------------------------------------------------------------------------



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
                aria-label="Programas académicos, servicios o actividades de la dependencia">
            </textarea>

            <input
                name="Programa_T1R${i}RO"
                readonly
                class="paso check-verificacion"
                id="Programa_T1R${i}RO"
                data-campo="Programa_T1R${i}"
            >
        </td>

        <td data-columna="UsuariosH1T_1">
            <input
                type="number"
                name="Usuarios1_T1R${i}"
                class="input_tabla"
                aria-label="Usuarios1">

            <input
                name="Usuarios1_T1R${i}RO"
                readonly
                class="paso check-verificacion"
                id="Usuarios1_T1R${i}RO"
                data-campo="Usuarios1_T1R${i}"
            >
        </td>

        <td data-columna="UsuariosM1T_1">
            <input
                type="number"
                name="Usuarios2_T1R${i}"
                class="input_tabla"
                aria-label="Usuarios2">

            <input
                name="Usuarios2_T1R${i}RO"
                readonly
                class="paso check-verificacion"
                id="Usuarios2_T1R${i}RO"
                data-campo="Usuarios2_T1R${i}"
            >
        </td>

        <td data-columna="UsuariosH2T_1">
            <input
                type="number"
                name="Usuarios3_T1R${i}"
                class="input_tabla"
                aria-label="Usuarios3">

            <input
                name="Usuarios3_T1R${i}RO"
                readonly
                class="paso check-verificacion"
                id="Usuarios3_T1R${i}RO"
                data-campo="Usuarios3_T1R${i}"
            >
        </td>

        <td data-columna="UsuariosM2T_1">
            <input
                type="number"
                name="Usuarios4_T1R${i}"
                class="input_tabla"
                aria-label="Usuarios4">

            <input
                name="Usuarios4_T1R${i}RO"
                readonly
                class="paso check-verificacion"
                id="Usuarios4_T1R${i}RO"
                data-campo="Usuarios4_T1R${i}"
            >
        </td>

        <td data-columna="UsuariosH3T_1">
            <input
                type="number"
                name="Usuarios5_T1R${i}"
                class="input_tabla"
                aria-label="Usuarios5">

            <input
                name="Usuarios5_T1R${i}RO"
                readonly
                class="paso check-verificacion"
                id="Usuarios5_T1R${i}RO"
                data-campo="Usuarios5_T1R${i}"
            >
        </td>

        <td data-columna="UsuariosM3T_1">
            <input
                type="number"
                name="Usuarios6_T1R${i}"
                class="input_tabla"
                aria-label="Usuarios6">

            <input
                name="Usuarios6_T1R${i}RO"
                readonly
                class="paso check-verificacion"
                id="Usuarios6_T1R${i}RO"
                data-campo="Usuarios6_T1R${i}"
            >
        </td>

        <td data-columna="UsuariosH4T_1">
            <input
                type="number"
                name="Usuarios7_T1R${i}"
                class="input_tabla"
                aria-label="Usuarios7">

            <input
                name="Usuarios7_T1R${i}RO"
                readonly
                class="paso check-verificacion"
                id="Usuarios7_T1R${i}RO"
                data-campo="Usuarios7_T1R${i}"
            >
        </td>

        <td data-columna="UsuariosM4T_1">
            <input
                type="number"
                name="Usuarios8_T1R${i}"
                class="input_tabla"
                aria-label="Usuarios8">

            <input
                name="Usuarios8_T1R${i}RO"
                readonly
                class="paso check-verificacion"
                id="Usuarios8_T1R${i}RO"
                data-campo="Usuarios8_T1R${i}"
            >
        </td>

        <td data-columna="UsuariosH5T_1">
            <input
                type="number"
                name="Usuarios9_T1R${i}"
                class="input_tabla"
                aria-label="Usuarios9">

            <input
                name="Usuarios9_T1R${i}RO"
                readonly
                class="paso check-verificacion"
                id="Usuarios9_T1R${i}RO"
                data-campo="Usuarios9_T1R${i}"
            >
        </td>

        <td data-columna="UsuariosM5T_1">
            <input
                type="number"
                name="Usuarios10_T1R${i}"
                class="input_tabla"
                aria-label="Usuarios10">

            <input
                name="Usuarios10_T1R${i}RO"
                readonly
                class="paso check-verificacion"
                id="Usuarios10_T1R${i}RO"
                data-campo="Usuarios10_T1R${i}"
            >
        </td>
    <td>
            <button
        type="button"
        class="borrar-fila"
        title="Eliminar fila">
        ✕
    </button>
        </td>

    `;

   agregarColumna(fila, i, "T1", columnas.T1 ?? []);  
   agregarMarcasColor(fila, false);

    tbody.appendChild(fila);
    ocultarColumnasOriginales("T1", columnasExtra);
    activarAutoExpand(fila);
    
}


function agregarColumna(renglon,nFila,tabla,columnas, revision = false) {

    

    columnas.filter(columna => columna.activo !== false)
            .forEach(columna => {

                  const celda = document.createElement("td");
                        celda.classList.add("columna-extra");

                  //                const nombre = `extraC${columna.id}_T1R${nFila}`;
         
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

        construirObservacionExtra(tabla, columna, false);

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
                aria-label="División,Departamento o Jefatura">
            </textarea>

            <input
                name="Programa_T1_1R${i}RO"
                id="Programa_T1_1R${i}RO"
                data-campo="Programa_T1_1R${i}"
                readonly
                class="paso check-verificacion"
            >
        </td>

        <td data-columna="UsuariosH1T1_1">
            <input
                type="number"
                name="Usuarios1_T1_1R${i}"
                class="input_tabla"
                aria-label="Usuarios1">

            <input
                name="Usuarios1_T1_1R${i}RO"
                class="paso check-verificacion"
                id="Usuarios1_T1_1R${i}RO"
                data-campo="Usuarios1_T1_1R${i}"
                readonly
            >
        </td>

        <td data-columna="UsuariosM1T1_1">
            <input
                type="number"
                name="Usuarios2_T1_1R${i}"
                class="input_tabla"
                aria-label="Usuarios2">

            <input
                name="Usuarios2_T1_1R${i}RO"
                class="paso check-verificacion"
                id="Usuarios2_T1_1R${i}RO"
                data-campo="Usuarios2_T1_1R${i}"
                readonly
            >
        </td>

        <td data-columna="UsuariosH2T1_1">
                <input
                type="number"
                name="Usuarios3_T1_1R${i}"
                class="input_tabla"
                aria-label="Usuarios3">

            <input
                name="Usuarios3_T1_1R${i}RO"
                class="paso check-verificacion"
                readonly
                id="Usuarios3_T1_1R${i}RO"
                data-campo="Usuarios3_T1_1R${i}"
            >
        </td>

        <td data-columna="UsuariosM2T1_1">
            <input
                type="number"
                name="Usuarios4_T1_1R${i}"
                class="input_tabla"
                aria-label="Usuarios4">

            <input
                name="Usuarios4_T1_1R${i}RO"
                class="paso check-verificacion"
                readonly
                id="Usuarios4_T1_1R${i}RO"
                data-campo="Usuarios4_T1_1R${i}"
            >
        </td>

        <td data-columna="UsuariosH3T1_1">
            <input
                type="number"
                name="Usuarios5_T1_1R${i}"
                class="input_tabla"
                aria-label="Usuarios5">

            <input
                name="Usuarios5_T1_1R${i}RO"
                class="paso check-verificacion"
                readonly
                id="Usuarios5_T1_1R${i}RO"
                data-campo="Usuarios5_T1_1R${i}"
            >
        </td>

        <td data-columna="UsuariosM3T1_1">
                <input
                type="number"
                name="Usuarios6_T1_1R${i}"
                class="input_tabla"
                aria-label="Usuarios6">

            <input
                name="Usuarios6_T1_1R${i}RO"
                class="paso check-verificacion"
                readonly
                id="Usuarios6_T1_1R${i}RO"
                data-campo="Usuarios6_T1_1R${i}"
            >
        </td>

        <td data-columna="UsuariosH4T1_1">
                <input
                type="number"
                name="Usuarios7_T1_1R${i}"
                class="input_tabla"
                aria-label="Usuarios7">

            <input
                name="Usuarios7_T1_1R${i}RO"
                class="paso check-verificacion"
                readonly
                id="Usuarios7_T1_1R${i}RO"
                data-campo="Usuarios7_T1_1R${i}"
            >
        </td>

        <td data-columna="UsuariosM4T1_1">
                    <input
                type="number"
                name="Usuarios8_T1_1R${i}"
                class="input_tabla"
                aria-label="Usuarios8">

            <input
                name="Usuarios8_T1_1R${i}RO"
                class="paso check-verificacion"
                readonly
                id="Usuarios8_T1_1R${i}RO"
                data-campo="Usuarios8_T1_1R${i}"
            >
        </td>

        <td data-columna="UsuariosH5T1_1">
            <input
                type="number"
                name="Usuarios9_T1_1R${i}"
                class="input_tabla"
                aria-label="Usuarios9">

            <input
                name="Usuarios9_T1_1R${i}RO"
                class="paso check-verificacion"
                readonly
                id="Usuarios9_T1_1R${i}RO"
                data-campo="Usuarios9_T1_1R${i}"
            >
        </td>

        <td data-columna="UsuariosM5T1_1">
            <input
                type="number"
                name="Usuarios10_T1_1R${i}"
                class="input_tabla"
                aria-label="Usuarios10">

            <input
                name="Usuarios10_T1_1R${i}RO"
                class="paso check-verificacion"
                readonly
                id="Usuarios10_T1_1R${i}RO"
                data-campo="Usuarios10_T1_1R${i}"
            >
        </td>

            <td>            
            <button
        type="button"
        class="borrar-fila"
        title="Eliminar fila">
        ✕
    </button>
        </td>
    `;
    agregarColumna(fila, i, "T1_1", columnas.T1_1 ?? []);
    agregarMarcasColor(fila, false);

    tbody.appendChild(fila);
    ocultarColumnasOriginales("T1_1", columnasExtra);
    activarAutoExpand(fila);
}







// -----------------------Agregar fila tabla 3(cambiaron de nombre solo visualmente)

function agregarFila2(columnas = columnasExtra){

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
        </td>

        <td data-columna="Edif_T2">
            <select
                id="Edificio_Select_T2R${i}"
                class="tabla_select"
                aria-label="Edificio"
                data-select="Edificio_T2R${i}">

                <option value="">
                    -- Selecciona un edificio--
                </option>

            </select>
            
            <input
                name="Edificio_T2R${i}"
                id="Edificio_T2R${i}"
                class="pruebaSelect"
                aria-label="Edificio"
                readonly
                >



            <input
                name="Edificio_T2R${i}RO"
                class="paso check-verificacion"
                readonly
                id="Edificio_T2R${i}RO"
                data-campo="Edificio_Select_T2R${i}"
            >
        </td>

        <td data-columna="Nivel_T2">

        <select
                   id="Nivel_Select_T2R${i}"
                   class="input_tabla"
                   data-select="Nivel_T2R${i}"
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
                 <option value="Nivel 10" data-Valor2="N10">Nivel 10</option>
                 <option value="Nivel 11" data-Valor2="N11">Nivel 11</option>
             </select>
             <input
                   id="Nivel_T2R${i}"
                   name="Nivel_T2R${i}"
                   class="input_tabla pruebaSelect"
                   aria-label="Nivel"
                   readonly
            >



            <input
                name="Nivel_T2R${i}RO"
                class="paso check-verificacion"
                readonly
                id="Nivel_T2R${i}RO"
                data-campo="Nivel_Select_T2R${i}"
            >
        </td>
        
        <td data-columna="LOCEspacio_T2">
            <input
                name="LOCEspacio_T2R${i}"
                id="LOCEspacio_T2R${i}"
                class="input_tabla"
                data-completar="LOCEspacioS_T2R${i}"
                aria-label="LOCEspacio"
            >

            <input
                name="LOCEspacio_T2R${i}RO"
                readonly
                class="paso check-verificacion"
                id="LOCEspacio_T2R${i}RO"
                data-campo="LOCEspacio_T2R${i}"
            >
        </td>




        <td data-columna="Espacio_T2">
        <div class="espacioVisible">
            <span class="claves" id="LOCEdificioS_T2R${i}"></span>
            <span  >-</span>
            <span class="claves" id="LOCNivelS_T2R${i}"></span>
            <span  >-</span>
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
                readonly
                class="paso check-verificacion"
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
                readonly
                class="paso check-verificacion"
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
                readonly
                class="paso check-verificacion"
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
                readonly
                class="paso check-verificacion"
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
                readonly
                class="paso check-verificacion"
                id="Horas_T2R${i}RO"
                data-campo="Horas_T2R${i}"
            >
        </td>

        <td>
            <button
        type="button"
        class="borrar-fila"
        title="Eliminar fila">
        ✕
    </button>
        </td>
    `;
    agregarColumna(fila, i, "T2", columnas.T2 ?? []);
    agregarMarcasColor(fila, false);
    
    tbody.appendChild(fila);
    ocultarColumnasOriginales("T2", columnasExtra);
    activarAutoExpand(fila);
}


//*-----------------------Agregar fila tabla 3*

function agregarFila3(columnas = columnasExtra){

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
                    type="text"
                    readonly
                    class="paso check-verificacion"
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
                    type="text"
                    readonly
                    class="paso check-verificacion"
                    id="MetrosCuadrados_T3R${i}RO"
                    data-campo="MetrosCuadrados_T3R${i}"
                >
            </td>

            <td>
            <button
        type="button"
        class="borrar-fila"
        title="Eliminar fila">
        ✕
    </button>
        </td>

        `;


    agregarColumna(fila, i, "T3", columnas.T3 ?? []);
    agregarMarcasColor(fila, false);

    tbody.appendChild(fila);
    ocultarColumnasOriginales("T3", columnasExtra);
    activarAutoExpand(fila);
}



function agregarFilaP(columnas = columnasExtra) {

    const tbodyP =
        document.getElementById(
            "tablaBodyP"
        );

    const i =
        obtenerNumeroFilaP();


    const fila =
        document.createElement("tr");


    fila.innerHTML = `

        <td data-columna="NFila_TP">
            ${i}
        </td>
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

            <div class="contenedorArchivo">

                <input
                    type="file"
                    id="Planos_T3R${i}"
                    name="Planos_T3R${i}"
                    class="archivoInput planoFilaInput"
                    data-compa="urlPlanos_T3R${i}"
                    data-compa2="nombreArchivoPlanos_T3R${i}"
                    data-compa3="nombrePlanos_T3R${i}"

                    accept=".pdf,.xlsx,.doc,.docx,.png,.jpg,.rar,.zip"
                >

                <span
                   id="nombreArchivoPlanos_T3R${i}" class="nombreArchivo">
                </span>


                <textarea
                    id="urlPlanos_T3R${i}"
                    name="urlPlanos_T3R${i}"
                    class="auto-expand input_tabla paso"
                    rows="1"
                    readonly
                    style="resize:none;"
                    aria-label="URL del plano"
                ></textarea>

            </div>

        </td>
    `;

    agregarColumna(fila, i, "TP", columnas.TP ?? []);
    agregarMarcasColor(fila, false);

    tbodyP.appendChild(fila);
}







//*-----------------------Agregar fila tabla Cotizaciones*

function agregarFilaC(columnas = columnasExtra){

    const tbody = document.getElementById("tablaCotizaciones");
    const i = obtenerNumeroFilaC();

    const fila = document.createElement("tr");

    fila.innerHTML = `
        <td data-columna="NFilaTC">
            ${i}
        </td>

        <td class="paso" data-columna="nombreCotizacion_TC">
            <input
                name="nombreCotizacion_TCR${i}"
                id="nombreCotizacion_TCR${i}"

                class="input_tabla "
                aria-label="Nombre de la Cotizacion"
                readonly
            >

        </td>

        <td data-columna="Cotizacion1_TC">
            <div class="contenedorArchivo">

                <input
                    type="file"
                    id="CotizacionAdquisicionG1_TCR${i}"
                    name="CotizacionAdquisicionG1_TCR${i}"
                    class="archivoInput "
                    data-compa2="nombrearchivo_TC${i}$"
                    data-compa="urlCotizacionAdquisicionG1_TCR${i}"
                    data-compa3="nombreCotizacion_TCR${i}"
                    accept=".pdf,.xlsx,.doc,.docx,.png,.jpg"
                >

                <span id="nombrearchivo_TC${i}$" class="nombreArchivo"></span>
                


                <textarea
                id="urlCotizacionAdquisicionG1_TCR${i}"
                name="urlCotizacionAdquisicionG1_TCR${i}"
                class="auto-expand input_tabla paso"
                rows="1"
                readonly                
                style="resize:none;"
                aria-label="Url de las Cotizaciones"
            > </textarea> 



            </div>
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
                readonly
                class="paso check-verificacion"
                id="anio_TCR${i}RO"
                data-campo="anio_TCR${i}"
            >

        </td>

        <td class="paso" data-columna="nombreCotizacion2_TC">
            <input
                id="nombreCotizacion2_TCR${i}"
                name="nombreCotizacion2_TCR${i}"
                class="input_tabla"
                aria-label="Nombre de la Cotizacion 2"
                readonly
            >
        </td>

        <td data-columna="Cotizacion2_TC">
            <div class="contenedorArchivo">

                <input
                    type="file"
                    id="CotizacionAdquisicionG2_TCR${i}"
                    name="CotizacionAdquisicionG2_TCR${i}"
                    data-compa="urlCotizacionAdquisicionG2_TCR${i}"
                    data-compa2="nombrearchivo2_TC${i}$"
                    data-compa3="nombreCotizacion2_TCR${i}"
                    class="archivoInput "
                    accept=".pdf,.xlsx,.doc,.docx,.png,.jpg"
                >

                <span 
                id="nombrearchivo2_TC${i}$"
                class="nombreArchivo"></span>

                 
                <textarea
                id="urlCotizacionAdquisicionG2_TCR${i}"
                name="urlCotizacionAdquisicionG2_TCR${i}"
                class="auto-expand input_tabla paso"
                rows="1"
                readonly
                
                style="resize:none;"
                aria-label="Url de las Cotizaciones"
            > </textarea> 


            </div>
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
                readonly
                class="paso check-verificacion"
                id="anioA2_TCR${i}RO"
                data-campo="anioA2_TCR${i}"
            >
        </td>
    `;
    agregarColumna(fila, i, "TC", columnas.TC ?? []);
    agregarMarcasColor(fila, false);
    
    tbody.appendChild(fila);
    ocultarColumnasOriginales("TC", columnasExtra);
    activarAutoExpand(fila);
}


//*-----------------------Agregar fila tabla 4*

function agregarFila4(columnas = columnasExtra){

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
        id="botonMenu_T4R${i}"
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
                      class="input_tabla programasAcademicosM auto-expand"
                      rows="3"
                      readonly
            ></textarea>

            
            <input
                  type="hidden"
                  id="ProgramaAcademicoSeleccionados_T4R${i}"
                  class="camposAuxiliaresdeTexto"
                  name="ProgramaAcademicoSeleccionados_T4R${i}"
            >
            

            
            <input
                name="ProgramaAcademico_T4R${i}RO"
                type="text"
                class="paso check-verificacion"
                id="ProgramaAcademico_T4R${i}RO"
                data-campo="botonMenu_T4R${i}"
                readonly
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
                id="Espacio_Select_T4R${i}"
                class="tabla_select"
                aria-label="Espacio"
                data-select="Espacio_T4R${i}"
                >

                <option value="">
                    -- Selecciona un espacio--
                </option>

            </select>


             </div>
            
            
            
             <input
                id="Espacio_T4R${i}"
                name="Espacio_T4R${i}"
                class="pruebaSelect"
                aria-label="Espacio">

            <input
                name="Espacio_T4R${i}RO"
                readonly
                class="paso check-verificacion"
                id="Espacio_T4R${i}RO"
                data-campo="Espacio_Select_T4R${i}"
            >
        </td>






        <td data-columna="Clave_T4">
            <textarea
                name="Clave_T4R${i}"
                class="auto-expand input_tabla"
                rows="1"
                style="resize:none;"
                aria-label="clave">
            </textarea>

            <input
                name="Clave_T4R${i}RO"
                readonly
                class="paso check-verificacion"
                id="Clave_T4R${i}RO"
                data-campo="Clave_T4R${i}"
            >
        </td>

          

        <td data-columna="nombreDelEquipo_T4">
            <textarea
                name="nombredelEquipo_T4R${i}"
                id="nombredelEquipo_T4R${i}"
                class="auto-expand input_tabla obligatorio"
                rows="1"
                style="resize:none;"
                aria-label="Nombre del Equipo">
            </textarea>

            <input
                name="nombredelEquipo_T4R${i}RO"
                readonly
                class="paso check-verificacion"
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
                readonly
                class="paso check-verificacion"
                id="cantidad_T4R${i}RO"
                data-campo="cantidad_T4R${i}"
            >
        </td>




        <td data-columna="especificaciones_T4">
            <textarea
                name="especificaciones_T4R${i}"
                class="auto-expand input_tabla expandible limite-altura"
                rows="1"
                style="resize:none;"
                aria-label="Especificaciones"
                >
            </textarea>

            <input
                name="especificaciones_T4R${i}RO"
                readonly
                class="paso check-verificacion"
                id="especificaciones_T4R${i}RO"
                data-campo="especificaciones_T4R${i}"
            >
        </td>








        <td data-columna="justificacion_T4">
            <textarea
                id="justificacion_T4R${i}"
                name="justificacion_T4R${i}"
                class="auto-expand input_tabla expandible limite-altura"
                rows="1"
                style="resize:none;"
                aria-label="Justificación">
            </textarea>

            <input
                name="justificacion_T4R${i}RO"
                readonly
                class="paso check-verificacion"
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
                <input
                name="precio_T4R${i}RO"
                readonly
                class="paso check-verificacion"
                id="precio_T4R${i}RO"
                data-campo="precio_T4R${i}"
            >

            </div>
      </td>
            





        <td>
            <div class="precio-wrapper" data-columna="precioTotal_T4">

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
                readonly
                class="paso check-verificacion"
                id="nombreCotizacion_T4R${i}RO"
                data-campo="nombreCotizacion_T4R${i}"
            >
        </td>







        <td class="paso">
            <div class="contenedorArchivo paso" data-columna="Cotizacion1_T4">

                <input
                    type="file"
                    name="CotizacionAdquisicion_T4R${i}"
                    class="archivoInput"
                    accept=".pdf,.xlsx,.doc,.docx,.png,.jpg"
                >

                <span class="nombreArchivo"></span>

                <button type="button" class="borrarArchivo">
                    ❌
                </button>

            </div>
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
                readonly
                class="paso check-verificacion"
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
                    aria-label="Precio Total 2 mas IVA"
                >

            </div>


        </td>
        
        









        <td data-columna="nombreCotizacion2_T4">
            <select
                id="nombreCotizacion2_T4R${i}"
                name="nombreCotizacion2_T4R${i}"
                class="tabla_select"
                aria-label="Nombre del archivo donde esta la Cotizacion de la alternativa 2 del Equipo">

                <option value="">
                    -- Selecciona una cotización--
                </option>

            </select>

            <input
                name="nombreCotizacion2_T4R${i}RO"
                readonly
                class="paso check-verificacion"
                id="nombreCotizacion2_T4R${i}RO"
                data-campo="nombreCotizacion2_T4R${i}"
            >
        </td>








        <td class="paso" data-columna="Cotizacion2_T4">
            <div class="contenedorArchivo paso">

                <input
                    type="file"
                    name="CotizacionAdquisicion2_T4R${i}"
                    class="archivoInput"
                    accept=".pdf,.xlsx,.doc,.docx,.png,.jpg"
                >

                <span class="nombreArchivo"></span>

                <button type="button" class="borrarArchivo">
                    ❌
                </button>

            </div>
        </td>

        <td>
            <button
        type="button"
        class="borrar-fila"
        title="Eliminar fila">
        ✕
    </button>
        </td>
    `;
    agregarColumna(fila, i, "T4", columnas.T4 ?? []);
    agregarMarcasColor(fila, false);


    ocultarColumnasOriginales("T4", columnasExtra);
    const filaTotal =
  document.getElementById("filaTotalTabla4");

if (filaTotal) {
  tbody.insertBefore(fila, filaTotal);
} else {
  tbody.appendChild(fila);
}
    activarAutoExpand(fila);
}






function agregarFila5(columnas = columnasExtra){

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
                id="ProgramaAcademico_T5R${i}"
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
                id="Espacio_T5R${i}"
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
                id="nombredelEquipo_T5R${i}"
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
                readonly
                class="paso check-verificacion"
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
                readonly
                class="paso check-verificacion"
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
                readonly
                class="paso check-verificacion"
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
                readonly
                class="paso check-verificacion"
                id="cantidadBuen_estado_T5R${i}RO"
                data-campo="cantidadBuen_estado_T5R${i}"
            >
        </td>
    `;
    agregarColumna(fila, i, "T5", columnas.T5 ?? []);
    agregarMarcasColor(fila, false);
    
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












                //-------------------------Construccion de la Tabla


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




//-----------------------------------------------Enlaces Tabla1-Tabla4-Tabla2------------------------------------------------------------------------- 



//---------------------------------------------------Actualizacion de los selects de nombres de archivos
/*
function compartirValoresSelects(){

    document.querySelectorAll('[id^="Nivel_Select_T2R"]').forEach(campo => {

        const nivel = document.getElementById(campo.dataset.select);

        if (nivel) {
            nivel.value = campo.value;
        }

    });
    document.querySelectorAll('[id^="ProgramaAcademico_Select_T4R"]').forEach(campo => {

        const programa = document.getElementById(campo.dataset.select);

        if (programa) {
            programa.value=campo.value;
        }

    });

}
*/
function compartirValoresinputToSelects(){

    document.querySelectorAll('[id^="Nivel_Select_T2R"]').forEach(campo => {

        const nivel = document.getElementById(campo.dataset.select);

        if (nivel) {
            campo.value=nivel.value;
        }

    });
/*
    document.querySelectorAll('[id^="ProgramaAcademico_Select_T4R"]').forEach(campo => {

        const programa = document.getElementById(campo.dataset.select);

        if (programa) {
            campo.value=programa.value;
        }

    });

*/
    document.querySelectorAll('[id^="Espacio_Select_T4R"]').forEach(campo => {

        const espacio = document.getElementById(campo.dataset.select);

        if (espacio) {
            campo.value=espacio.value;
        }

    });
    document.querySelectorAll('[id^="Edificio_Select_T2R"]').forEach(campo => {

        const edificio = document.getElementById(campo.dataset.select);

        if (edificio) {
            campo.value=edificio.value;
        }

    });

    
}



//-------------------------------------------completar las claves de Espacio----------------------------------------------------

document.addEventListener("change", e => {

    if (!e.target.id?.startsWith("LOC_Edificio_T2R") && !e.target.id?.startsWith("LOCEspacio_T2R")) return;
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

    if (!e.target.id?.startsWith("Nivel_Select_T2R")) return;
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

//---------------------------------------------------------------------
const nombreEspacio = fila.querySelector(
    '[id^="Espacio_Visible_T2R"]'
)?.value.trim() ?? "";

const espacioCompleto = fila.querySelector(
    'input[id^="Espacio_T2R"]'
);












//-------------------------------------------------------------------------------------------------------------------------------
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
         
        const claves = [
    spanEdificio?.textContent.trim(),
    spanNivel?.textContent.trim(),
    spanEspacio?.textContent.trim()
];

const clave = claves.every(Boolean)
    ? claves.join("-")
    : "";

if (espacioCompleto) {
    espacioCompleto.value = nombreEspacio
        ? `${clave ? clave + " " : ""}${nombreEspacio}`
        : "";
}



    });
}











//--------------------------Actualiza de la version visual del select al input real




document.addEventListener("change", function (e) {

    if (
        !e.target.id?.startsWith("Nivel_Select_T2R") &&
  //      !e.target.id?.startsWith("ProgramaAcademico_Select_T4R")&&
        !e.target.id?.startsWith("Edificio_Select_T2R")&&
        !e.target.id?.startsWith("Espacio_Select_T4R")
    ) return;

    const campo = e.target;

    const destino =
        document.getElementById(campo.dataset.select);

    if (destino) {
        destino.value = campo.value;
        
        
        /* if (destino.id.startsWith("Espacio_T4R")
            
          ) {
              
             }
        */
       if (campo.id.startsWith("Espacio_Select_T4R")) {

    campo.setCustomValidity("");

    const clave = campo.selectedOptions[0]?.dataset.clave ?? "";

    if (campo.value && !clave) {

        campo.setCustomValidity(
            "⚠️ Completa las claves LOC del edificio, nivel y espacio en la Tabla 2."
        );

        campo.reportValidity();
    }
}
/*       if (e.target.id?.startsWith("Espacio_Select_T4R")){
              const fila=campo.closest("tr");
              const LocEdificio = fila.querySelector(`[id^="LOCEdificioS_T2R"]`);
              const LocNivel = fila.querySelector(`[id^="LOCNivelS_T2R"]`);
              const LocEspacio = fila.querySelector(`[id^="LOCEspacioS_T2R"]`);
       
               if (
                            !LocEdificio?.textContent.trim() ||
                            !LocNivel?.textContent.trim() ||
                            !LocEspacio?.textContent.trim()) {
                            campo.setCustomValidity(
                            "⚠️ Completa los rubros de LOC del edificio,nivel y LOC-espacio."
                            );

                            campo.reportValidity();
                            return;
               }
            }      
*/        
        if (campo.id.startsWith("Espacio_Select_T4R")) {
 
        const campoClave = campo.closest("td").querySelector(
            ".clave-espacio-t4"
        );

        if (campoClave) {
            campoClave.value =
                campo.selectedOptions[0]?.dataset.clave ?? "";
        }
        copiarCampoT4aT5(destino);
    }

   }

});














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
/*
const haySeleccionGuardada =
    guardados?.value !== "";
*/

const haySeleccionGuardada =
    !!guardados &&
    guardados.value !== "";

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
            
//            option.name=campo.id+"_"+programa;

            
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



//---------------------------------------selects edificio tabla2 real( tabla3 visual)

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
        'select[id^="Edificio_Select_T2R"]'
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




/* V oldie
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
        'select[id^="Espacio_Select_T4R"]'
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

//----------------------------------------Nueva funcion----------------------------------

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
        'select[id^="Espacio_Select_T4R"], ' +   'select[name^="Espacio_T4R"]'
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


tbody2.addEventListener("change", e => {

    if (!e.target.name?.startsWith("Espacio_T2R")) return;

    actualizarOpcionesEspacios();
});



function actualizarOpcionesCotizacion1() {
    const nombresCot = [];


    tbodyC.querySelectorAll('[name^="CotizacionAdquisicionG1_TCR"]').forEach(input => {
        
       const fila = input.closest("tr");

       const nombreCotizacion =fila.querySelector('[name^="nombreCotizacion_TCR"]');
        

       /* if (input.files.length === 0) return;
       
             const  valor = input.files[0].name;
//             const valor = input.value.trim();
        
            
        if (!valor) return;
        nombreCotizacion.value=valor;
        nombresCot.push(valor);
        */
       let valor = "";

// Si hay archivo nuevo, usamos su nombre
if (input.files.length > 0) {

    valor = input.files[0].name;

    // Solo sobrescribimos el nombre guardado
    // cuando realmente se eligió otro archivo
    nombreCotizacion.value = valor;

} else {

    // No hay archivo nuevo.
// Conservamos el nombre que ya estaba guardado.
    valor = nombreCotizacion.value.trim();
}

if (!valor) return;

nombresCot.push(valor);





    });


    
    // ---------------- COTIZACIÓN 1 ----------------

    tbody4.querySelectorAll(
        'select[name^="nombreCotizacion_T4R"]'
    ).forEach(select => {

        const valorActual = select.value;

        select.innerHTML =
            '<option value="">Seleccione...</option>';
        nombresCot.forEach(nombre => {

            const option = document.createElement("option");

            option.value = nombre;
            option.textContent = nombre;

            select.appendChild(option);
        });

        select.value = valorActual;
    });

    
}





function actualizarOpcionesCotizacion2() {
    const nombresCot = [];

    
    tbodyC.querySelectorAll('[name^="CotizacionAdquisicionG2_TCR"]').forEach(input => {
        const fila = input.closest("tr");

       const nombreCotizacion =fila.querySelector('[name^="nombreCotizacion2_TCR"]');

    /* 
        if (input.files.length === 0) return;
       
             const  valor = input.files[0].name;
//             const valor = input.value.trim();

        if (!valor) return;

        nombresCot.push(valor);
    */

        let valor = "";

        // Archivo nuevo
        if (input.files.length > 0) {

            valor = input.files[0].name;

            nombreCotizacion.value = valor;

        } else {

            // Cotización que ya estaba guardada
            valor = nombreCotizacion.value.trim();
        }

        if (!valor) return;

        nombresCot.push(valor);

    });
   
    

    // ---------------- COTIZACIÓN 1 ----------------

    tbody4.querySelectorAll(
        'select[name^="nombreCotizacion2_T4R"]'
    ).forEach(select => {

        const valorActual = select.value;

        select.innerHTML =
            '<option value="">Seleccione...</option>';
        nombresCot.forEach(nombre => {

            const option = document.createElement("option");

            option.value = nombre;
            option.textContent = nombre;

            select.appendChild(option);
        });

        select.value = valorActual;
    });
    
}



function actualizarSelects(data){
    document.querySelectorAll(
//    '#tablaBody2 select[id^="Edificio_Select_T2R"],'+
//    '#tablaBody4 select[id^="ProgramaAcademico_Select_T4R"],' +
//    '#tablaBody4 select[id^="Espacio_Select_T4R"],'+
    '#tablaBody4 select[name^="nombreCotizacion_T4R"],'+
    '#tablaBody4 select[name^="nombreCotizacion2_T4R"]'
).forEach(select => {

    if (data.hasOwnProperty(select.name)) {
        select.value = data[select.name];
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





function contarArchivosCargados() {

    let cantidad = 0;

    document.querySelectorAll(
        '.archivoInput'
    ).forEach(input => {

        if (input.files.length > 0) {
            cantidad += input.files.length;
        }
    });

    return cantidad;
}


/*
document.addEventListener("click", function(e) {

    const boton =
        e.target.closest(".programa-multiple-btn");

    if (!boton) return;

    e.stopPropagation();

    const contenedor =
        boton.closest(".programa-multiple");

    const menu =
        contenedor.querySelector(".programa-menu");


    document
        .querySelectorAll(".programa-menu")
        .forEach(m => {

            if (m !== menu) {
                m.style.display = "none";
            }

        });


    menu.style.display =
        menu.style.display === "block"
            ? "none"
            : "block";

});


*/




//----------------------------------------------Programas tabla 4

/*

document.addEventListener("click", function(e) {

    const boton =
        e.target.closest(".programa-multiple-btn");

    if (boton) {

        e.stopPropagation();

        const menu =
            document.getElementById(
                boton.dataset.menu
            );

        if (!menu) return;


        // Sacarlo físicamente de la tabla
        if (menu.parentElement !== document.body) {
            document.body.appendChild(menu);
        }


        const rect =
            boton.getBoundingClientRect();


        menu.style.left =
            rect.left + "px";

        menu.style.top =
            (rect.bottom + 4) + "px";


        const estabaAbierto =
            menu.style.display === "block";


        document
            .querySelectorAll(".programa-menu")
            .forEach(m => {
                m.style.display = "none";
            });


        menu.style.display =
            estabaAbierto
                ? "none"
                : "block";

        return;
    }


    // Si hacemos clic dentro del menú,
    // no cerrarlo
    if (e.target.closest(".programa-menu")) {
        return;
    }


    // Clic fuera = cerrar
    document
        .querySelectorAll(".programa-menu")
        .forEach(menu => {
            menu.style.display = "none";
        });

});
*/



// MENÚ MÚLTIPLE DE PROGRAMAS
// =====================================================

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





//--------------------------------- coppiar datos de tabla 4 a tabla5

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

tbody4.addEventListener(
    "input",
    function(e) {

        if (
            !e.target.id?.startsWith(
                "nombredelEquipo_T4R"
            )
        ) return;

        copiarCampoT4aT5(
            e.target
        );
    }
);






function mostrarVistaPreviaGlobal(input) {

    const file =
        input.files[0];

    if (!file) return;


    const vista =
        document.getElementById(
            "vistaPrevia"
        );

    if (!vista) return;


    // Si ya había una vista abierta
    cerrarVistaPrevia();


    // Recordamos dónde estaba originalmente
    vista.previewOriginal = {

        padre:
            vista.parentElement,

        siguiente:
            vista.nextSibling
    };


    const fieldset =
        document.createElement(
            "fieldset"
        );


    fieldset.classList.add(
        "fieldset-vista-previa"
    );


    const legend =
        document.createElement(
            "legend"
        );


    legend.textContent =
        file.name;


    fieldset.appendChild(
        legend
    );


    // Mostrar nuestra vista
    vista.classList.remove(
        "paso"
    );

    vista.innerHTML = "";


    const urlTemporal =
        URL.createObjectURL(
            file
        );

    vista.previewUrl = urlTemporal;



    if (
        file.type.startsWith(
            "image/"
        )
    ) {

        vista.innerHTML = `
            <img
                src="${urlTemporal}"
                class="previewImagen"
                alt="Vista previa"
            >
        `;

    } else if (
        file.type ===
        "application/pdf"
    ) {

        vista.innerHTML = `
            <iframe
                src="${urlTemporal}"
                class="previewPDF"
            ></iframe>
        `;






         } else if (/\.docx$/i.test(file.name)) {

        vista.textContent = "Cargando documento Word...";

        if (!window.mammoth || !window.DOMPurify) {
            vista.textContent =
                "No se pudieron cargar las bibliotecas para visualizar Word.";
        } else {

            file.arrayBuffer()
                .then(buffer => {
                    return mammoth.convertToHtml({
                        arrayBuffer: buffer
                    });
                })
                .then(resultado => {

                    // Evitar modificar una vista que ya fue cerrada
                    if (!vista.isConnected ||
                        vista.closest(".fieldset-vista-previa") !== fieldset) {
                        return;
                    }

                    vista.innerHTML =
                        DOMPurify.sanitize(resultado.value);

                })
                .catch(error => {

                    console.error("Error leyendo Word:", error);

                    if (vista.isConnected) {
                        vista.textContent =
                            "No fue posible visualizar este documento Word.";
                    }

                });
        }

    } else {

        vista.textContent =
            "No existe vista previa para este tipo de archivo.";

    }






/*    } else {

        vista.innerHTML = `
            <div class="previewInfo">

                <strong>
                    ${file.name}
                </strong>

                <br><br>

                No existe vista previa
                para este tipo de archivo.

            </div>
        `;
    }
*/

    fieldset.appendChild(
        vista
    );


    // Igual que tus observaciones:
    // lo sacamos del formulario
    // y lo ponemos encima de todo.
    document.body.appendChild(
        fieldset
    );
    
    const botonCerrar = document.createElement("button");

botonCerrar.type = "button";
botonCerrar.className = "cerrar-vista-previa";
botonCerrar.textContent = "✕";
botonCerrar.title = "Cerrar vista previa";
botonCerrar.setAttribute("aria-label", "Cerrar vista previa");

botonCerrar.addEventListener("click", () => {
    cerrarVistaPrevia();
});

fieldset.appendChild(botonCerrar);





}








function cerrarVistaPrevia() {

    const vista =
        document.getElementById(
            "vistaPrevia"
        );

    if (!vista) return;


    const fieldset =
        vista.closest(
            ".fieldset-vista-previa"
        );

    if (!fieldset) return;


    const original =
        vista.previewOriginal;
    if (vista.previewUrl) {
    URL.revokeObjectURL(vista.previewUrl);
    delete vista.previewUrl;
    }

    vista.innerHTML = "";

    vista.classList.add(
        "paso"
    );


    if (original) {

        if (
            original.siguiente &&
            original.siguiente.parentNode ===
                original.padre
        ) {

            original.padre.insertBefore(
                vista,
                original.siguiente
            );

        } else {

            original.padre.appendChild(
                vista
            );
        }


        delete vista.previewOriginal;
    }


    fieldset.remove();
}











//--------------------------------------------------Mecanica de archivos----------------------------------------------------------------------------------------------------


/*
document.addEventListener("click", (e) => {

    const boton = e.target.closest(".botonSeleccionarPlanos");
    if (!boton) return;

    const contenedor = boton.closest(".contenedorArchivo");
    if (!contenedor) return;

    const inputsPlanos =
        contenedor.querySelectorAll(".archivoMultipleInput");

    let inputDisponible = null;

    inputsPlanos.forEach(input => {

        if (input.files.length === 0) {
            inputDisponible = input;
        }

    });

    if (inputDisponible) {
        inputDisponible.click();
    }

});

*/







document.addEventListener("change", (e) => {

    if (!e.target.matches(".archivoInput")) return;

    const input = e.target;
    const contenedor = input.closest(".contenedorArchivo");
    const nombres = contenedor.querySelector(".nombreArchivo");

    if (input.files.length === 0) return;

    const file = input.files[0];



    if (
    input.matches(
        ".planoFilaInput"
    )
) {
    const nombreCampo =
        input.dataset.compa3;

    const campoNombre =
        document.getElementById(
            nombreCampo
        );

        if (campoNombre) {

        campoNombre.value =
            file.name;
    }


    nombres.innerHTML = "";


    const item =
        document.createElement("div");

    item.classList.add(
        "archivoItem"
    );

    item.inputArchivo =
        input;


    item.innerHTML = `
        <div class="contnombre">

            <span>
                ${file.name}
            </span>

            <button
                type="button"
                class="borrarArchivo"
            >
                ❌
            </button>
            
            
            <button
            type="button"
            class="verArchivo"
        >
            👁 Vista previa
        </button>


        </div>
    `;


    nombres.appendChild(
        item
    );

    return;
}

    // =====================================================
    // PLANOS
    // Cada archivo queda guardado en SU PROPIO INPUT
    // =====================================================

// --------------------------------------Logica de archivos multiple
    /*
    if (input.matches(".archivoMultipleInput")) {
         const mensaje = contenedor.querySelector(".mensajeArchivos");
        // Nombre que tiene este input:
        // Planos_T3R1, Planos_T3R2, etc.

        const item = document.createElement("div");
        item.classList.add("archivoItem");

        // Este item queda asociado específicamente
        // con el input que contiene este archivo.
        item.inputArchivo = input;

        item.innerHTML = `<div class="contnombre">
                <span>${file.name}</span>

                <button type="button" class="borrarArchivo">
                    ❌
                </button>
            </div>`;

        nombres.appendChild(item);


        // El input que ya tiene archivo se oculta.
        input.style.display = "none";


        // Buscamos el siguiente número
        const inputsPlanos = contenedor.querySelectorAll(
            'input[type="file"].archivoMultipleInput'
        );

        let siguienteNumero = 1;

        inputsPlanos.forEach(inp => {

            const match = inp.name.match(/Planos_T3R(\d+)/);

            if (match) {
                siguienteNumero = Math.max(
                    siguienteNumero,
                    Number(match[1]) + 1
                );
            }
        });


        // Creamos NUEVO input vacío
        const nuevoInput = input.cloneNode();

        nuevoInput.value = "";

        nuevoInput.name = `Planos_T3R${siguienteNumero}`;
        nuevoInput.id = `Planos_T3R${siguienteNumero}`;

     //   nuevoInput.style.display = "block";

        contenedor.appendChild(nuevoInput);

        let cantidadArchivos = 0;

contenedor
    .querySelectorAll(".archivoMultipleInput")
    .forEach(inputPlano => {

        if (inputPlano.files.length > 0) {
            cantidadArchivos++;
        }

    });

mensaje.textContent =
    cantidadArchivos === 1
        ? "1 archivo cargado"
        : `${cantidadArchivos} archivos cargados`;


        return;
    }
*/

    // =====================================================
    // COTIZACIONES
    // Solamente UN archivo por input
    // =====================================================

    nombres.innerHTML = "";

    const item = document.createElement("div");
    item.classList.add("archivoItem");

    item.inputArchivo = input;

    item.innerHTML = `
        <div class="contnombre">
            <span>${file.name}</span>

            <button type="button" class="borrarArchivo">
                ❌
            </button>

            

            <button
            type="button"
            class="verArchivo"
            >
            👁 Vista previa
        </button>




        </div>
    `;

    nombres.appendChild(item);
});






//------------------------Borrar archivox------------------------

document.addEventListener("click", (e) => {

    const boton = e.target.closest(".borrarArchivo");
    if (!boton) return;

    const item = boton.closest(".archivoItem");
    if (!item) return;

    const input = item.inputArchivo;
    if (!input) return;

    // Por ahora SOLO PLANOS
    
    const contenedor = input.closest(".contenedorArchivo");
    const nombres = contenedor.querySelector(".nombreArchivo");            
    
    //---------------------------------Planos------------------------------------------------
    /*      
    if (input.matches(".archivoMultipleInput")) {
                                    const mensaje = contenedor.querySelector(".mensajeArchivos");
                                
                                    // Borra el nombre + ❌
                                        item.remove();
                                    
                                    // Borra el input que contenía ese archivo
                                    
                                        input.remove();
                                    
                                
                                
                                    // Recalcular archivos que quedan
                                    let cantidadArchivos = 0;
                                
                                    contenedor
                                        .querySelectorAll(".archivoMultipleInput")
                                        .forEach(inputPlano => {
                                
                                            if (inputPlano.files.length > 0) {
                                                cantidadArchivos++;
                                            }
                                
                                        });
                                
                                
                                    // Actualizar mensaje
                                    if (cantidadArchivos === 0) {
                                
                                        mensaje.textContent =
                                            "Seleccione uno o más archivos para adjuntar";
                                
                                    } else if (cantidadArchivos === 1) {
                                
                                        mensaje.textContent =
                                            "1 archivo cargado";
                                
                                    } else {
                                
                                        mensaje.textContent =
                                            `${cantidadArchivos} archivos cargados`;
                                
                                    }
                                      return;
                }
                */

if (
    input.matches(
        ".planoFilaInput"
    )
) {

    const urlCampo =
        input.dataset.compa;


    // Quitamos solamente
    // el archivo NUEVO
    input.value = "";


    const urlAnterior =
        urlCotizacionesActuales[
            urlCampo
        ] || "";


    const campoURL =
        document.getElementById(
            urlCampo
        );


    if (campoURL) {
        campoURL.value =
            urlAnterior;
    }


    item.remove();


    // Si ya había un plano guardado,
    // volvemos a mostrar su enlace
    if (urlAnterior) {

        const numero =
            input.name.match(
                /Planos_T3R(\d+)/
            )?.[1] || "";


        const urlLimpia =
            String(urlAnterior)
                .replace(
                    /^Plano_\d+:\s*/,
                    ""
                )
                .trim();


        nombres.innerHTML = `
            <a
                href="${urlLimpia}"
                target="_blank"
                rel="noopener noreferrer"
            >
                Plano ${numero}
            </a>
        `;

    } else {

        nombres.innerHTML = "";
    }


    return;
}

//-------------------------------Cotizaciones-----------------------------------------------------



         if (
        input.name.startsWith("CotizacionAdquisicionG1_TCR") ||
        input.name.startsWith("CotizacionAdquisicionG2_TCR")
    ) {

        const nombreCampo = input.dataset.compa3;
        const urlCampo = input.dataset.compa;


        // Cancelamos ÚNICAMENTE el archivo nuevo
        input.value = "";


        // Recuperamos lo que estaba vigente antes
        const nombreAnterior =
            nombresCotizacionesActuales[nombreCampo] || "";

        const urlAnterior =
            urlCotizacionesActuales[urlCampo] || "";


        // Campo donde guardas el nombre
        const campoNombre =
            document.getElementById(nombreCampo);

        if (campoNombre) {
            campoNombre.value = nombreAnterior;
        }


        // Campo de URL visible
        const campoURL =
            document.getElementById(urlCampo);

        if (campoURL) {
            campoURL.value = urlAnterior;
        }


        // Quitar la presentación del archivo nuevo
        item.remove();


        // Si existía una cotización anterior,
        // la volvemos a mostrar como vínculo
        if (nombreAnterior && urlAnterior) {

            nombres.innerHTML = `
                <a
                    href="${urlAnterior}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    ${nombreAnterior}
                </a>
            `;

        } else {

            // Esta fila nunca había tenido cotización
            nombres.innerHTML = "";

        }


        // Volver a actualizar los selects de Tabla 4
        if (
            input.name.startsWith(
                "CotizacionAdquisicionG1_TCR"
            )
        ) {

            actualizarOpcionesCotizacion1();

        } else {

            actualizarOpcionesCotizacion2();

        }


        return;
    }


    // =====================================================
    // OTRAS COTIZACIONES
    // =====================================================

    // Para los otros inputs de archivo que usan este tache
    input.value = "";
    item.remove();

});

//-----------------------------Vista previa ---------------------------------------------------------------------

document.addEventListener("click", e => {

    const boton =
        e.target.closest(
            ".verArchivo"
        );

    if (!boton) return;


    const item =
        boton.closest(
            ".archivoItem"
        );

    if (!item) return;


    const input =
        item.inputArchivo;

    if (!input) return;


    mostrarVistaPreviaGlobal(
        input
    );
});




document.addEventListener(
    "click",
    e => {


        // Si presionaste Vista previa,
        // no la cierres.
        if (
            e.target.closest(
                ".verArchivo"
            )
        ) {
            return;
        }


        // Si estás interactuando
        // dentro de la vista previa,
        // tampoco.
        if (
            e.target.closest(
                ".fieldset-vista-previa"
            )
        ) {
            return;
        }


        cerrarVistaPrevia();
    }
);









//---------------------------Definicion de variables para selects de D Generales-------------------------------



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

  const filas = document.querySelectorAll("#tablaBody1_1 tr");
  const ultimaFila = filas[filas.length - 1];

  if (ultimaFila.contains(e.target)) {
    agregarFila1_1();
  }
});

document.getElementById("tablaBody2").addEventListener("change", e => {
  if (!e.target.id?.startsWith("Edificio_Select_T2R")) return;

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

document.getElementById("tablaBodyP").addEventListener("change", e => {
  if (!e.target.name?.startsWith("Planos_T3R")) return;

  const filas = document.querySelectorAll("#tablaBodyP tr");
  const ultimaFila = filas[filas.length - 1];

  if (ultimaFila.contains(e.target)) {
    agregarFilaP();
    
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



document
  .getElementById("tablaBody4")
  .addEventListener("change", e => {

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




  //---------------------------Recalcular Totales-------------------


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






//Recuerda agregar esta misma funcion para cada tabla en caso de que las 4 tablas queden en la misma pagina cosa que aun no decido














//------------------------Evaluacion para borrar------------------------------------
function generarDependencia() {
  const valor = dependenciaInput.value.trim();
  const celdasDep = document.querySelectorAll("[id^='dependenciaR']");
  celdasDep.forEach(celda => celda.textContent = valor);
}
//----------------------------------------------------------------------------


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

const siglasTipoBienes = new Map([
    ["Equipamento General (Capitulo 5000)", "EGC5000"],
["Bienes Tics","BT"],
["Flota Vehicular","FV"],
["Equipo de Laboratorio","EL"]]);








const mapaFolios = new Map([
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





/*function obtenerListaDependencias() {
    return Array.from(siglasDependencias.keys());
}
*/





const opciones = [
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







function actualizarObligatoriedadFila(fila) {
  /*¨
  const equipo = fila.querySelector(".obligatorio");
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



document.getElementById("tablaBody1_1").addEventListener("input", function (e) {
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
     const filas = document.querySelectorAll("#tablaBody tr");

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
 /*       if (fila.id === "filaTotalTabla") {
            return;
        }
*/
        numero++;
    });

    return numero;

    //  return document.querySelectorAll("#tablaBody tr").length -1;
}
function obtenerNumeroFila1_1(){
      const filas = document.querySelectorAll("#tablaBody1_1 tr");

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
 /*       if (fila.id === "filaTotalTabla") {
            return;
        }
*/
        numero++;
    });

    return numero;
  //return document.querySelectorAll("#tablaBody1_1 tr").length -1;
}


function obtenerNumeroFila2(){
       const filas = document.querySelectorAll("#tablaBody2 tr");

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
 /*       if (fila.id === "filaTotalTabla") {
            return;
        }
*/
        numero++;
    });

    return numero;
//  return document.querySelectorAll("#tablaBody2 tr").length - 1;
}

function obtenerNumeroFila3(){
       const filas = document.querySelectorAll("#tablaBody3 tr");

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
 /*       if (fila.id === "filaTotalTabla") {
            return;
        }
*/
        numero++;
    });

    return numero;
//    return document.querySelectorAll("#tablaBody3 tr").length - 1;
}





function obtenerNumeroFilaP() {

    const filas =
        document.querySelectorAll(
            "#tablaBodyP tr:not(.ejemplo)"
        );

    return filas.length + 1;
}



function obtenerNumeroFilaC(){
         const filas = document.querySelectorAll("#tablaCotizaciones tr");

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
 /*       if (fila.id === "filaTotalTabla") {
            return;
        }
*/
        numero++;
    });

    return numero;
//    return document.querySelectorAll("#tablaCotizaciones tr").length + 1;
}

function obtenerNumeroFila4(){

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

//  return document.querySelectorAll("#tablaBody4 tr").length - 1;
}

function obtenerNumeroFila5(){

     
                const filas = document.querySelectorAll("#tablaBody5 tr");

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
 /*       if (fila.id === "filaTotalTabla") {
            return;
        }
*/
        numero++;
    });

    return numero;

//  return document.querySelectorAll("#tablaBody5 tr").length - 1;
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

/*
function generarFolio() {
   return Math.random().toString(36).substr(2, 8).toUpperCase();
}
*/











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
                // precioTotal=valorUnitario*cantidadInput.value*1.16;
                
                //precioTotalinput.value=precioTotal;
                //formatearMiles(precioTotalinput);
                precioTotal = valorUnitario * cantidadInput.value * 1.16;

                precioTotalinput.value = formatoMilesNumero(precioTotal);
                
                actualizarTotalesTabla4();


            }

document.querySelectorAll(
    '#tablaBody5 textarea[name^="ProgramaAcademico_T5R"], ' +
    '#tablaBody5 textarea[name^="Espacio_T5R"],'+'#tablaBody5 textarea[name^="nombredelEquipo_T5R"]').forEach(campo=>{
                  const origen = document.getElementById(campo.dataset.relleno);
                  campo.value=origen.value;
    });
/*    
document.querySelector(".Tabla4")
               .addEventListener("change",function (event){
    
            const origen = event.target;    
               document
            .querySelectorAll(`[data-relleno="${origen.id}"]`)
            .forEach(destino => {
                destino.value = origen.value;
            });
                
               precioTotalMasIVA(event.target);

               });

*/




/*
document
        .getElementById(precioTotal);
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

*/








// V6  
//const direccionEnlace="https://script.google.com/macros/s/AKfycbwGftGIEgkoj3eXcFHXFDOuKpWsoQdaivav-wBPdMP3k7CpR_TJyfhwxCv3qmbLvqa2YA/exec"

// V7 

//const direccionEnlace="https://script.google.com/macros/s/AKfycbyrrLXQMsrqpSoPDWpkb4FCWwzxHjsVFTRmGEgajnz53ZTFpJOXEvK6PqGyDOrcJpE4/exec"

//V8 
//
 const direccionEnlace="https://script.google.com/macros/s/AKfycby9jNmixia074z8R6NI03VzvQii_rmHJ7xaoHKQ9X3OwWeYZB94cqkN6cewmbNzqTnq/exec"



let folioActual=null;
let edicionActual=null;
let numerodeEnvio=0;
let ExistenciaDeCotizaciones=false;
let folioCargado = false;


let ExistenciaDeCotizaciones_T4=false;


let ExistenciaDeCotizacionesA2=false;



let ExistenciaDeCotizacionesA2_T4=false;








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

    const nuevaColumna = {

        id: id,
        encabezado: encabezado,
        tipo: tipo,
        opciones: [],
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

        campoEncabezado.value = "";
        campoTipo.value = "";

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




//--------------------------------------Cargar UltimaVersion

async function cargarDatosPorFolio() {
    urlCotizacionesActuales = {};
    nombresCotizacionesActuales = {};
    mostrarEstadoCarga("Cargando solicitud por folio");
    const folio = document
        .getElementById("folioInput")
        .value
        .trim();

    if (!folio) {
        alert("Ingrese un folio.");
        return;
    }
    folioActual=folio;
    const datos = mapaFolios.get(folio);

    if (!datos) {
        alert("Folio no encontrado.");
        return;
    }

    // Cargar dependencia
setSelectValue(
        "dependencia",
        datos.dependencia
    );

    setSelectValue(
        "tipoDeSolicitud",
        datos.tipoDeBien
    );




try {    
    const res = await fetch(direccionEnlace, {
    method: "POST",
    body: JSON.stringify({
        action: "cargarUltimaVersion",
        dependencia:datos.dependencia,
        tipoDeBien:datos.tipoDeBien,
        folio:folio 
    })
});



const json = await res.json();
columnasExtra = json.columnas ?? {};
/*
if (!json.success || !json.data) {
    alert(
        "Este folio está asignado, pero todavía no tiene " +
        "ninguna solicitud ni borrador registrado, esta disponible para su correcto llenado."
    );
    let formularioVisible=document.getElementById("tablasFrame");
        formularioVisible.classList.remove("paso");
        folioActual = folio;
        folioCargado = true;
        terminarEstadoCarga("Cargando solicitud por folio");
    return;
}
*/



if (!res.ok ) {
    throw new Error("Error al consultar la solicitud");
}

const esNuevo = json.data == null;

const data = esNuevo 
        ? {
        __folio: folio,
        dependencia: datos.dependencia,
        tipoDeSolicitud: datos.tipoDeBien,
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
    }
    : json.data;

if (esNuevo) {
    document.getElementById("miFormulario").reset();

    ultimoBorradorGuardado = "";
    urlCotizacionesActuales = {};
    nombresCotizacionesActuales = {};
}


// const data =json.data;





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
  // Reconstruir filas
//  const filas = data.__filas || 10;
//  for (let i = 1; i <= filas; i++) {
//    agregarFila();
//  }

//alert("despues de cargar Borrador"+folioActual);

//      folioActual = folio;
      edicionActual=data.edicion;

      numerodeEnvio=data.numeroEnvio;
      if(!data.numeroEnvio){
               numerodeEnvio=0;
      }

// Restaurar selects encadenados
/*setSelectValue("secretaria", data.secretaria);

setTimeout(() => {
  setSelectValue("direccion", data.direccion);

  setTimeout(() => {
    setSelectValue("nivel", data.nivel);

    setTimeout(() => {
*/
//-------------------------------  activa selects
// folioValor.value=data.folio;
      setSelectValue("dependencia", data.dependencia);
      Object.keys(data).forEach(name => {
                          if (name.includes("__filas")) return;
                          if(name.includes("url")){
                                        urlCotizacionesActuales[name] = data[name];
                                        //alert("data:"+data[name]);
                                        //alert("urlcot"+urlCotizacionesActuales[name]);
                          };
                          if (
                               name.startsWith("nombreCotizacion_TCR") ||
                               name.startsWith("nombreCotizacion2_TCR")
                              ) {

                               nombresCotizacionesActuales[name] = data[name];
                       
                          }
                          if (name.includes("R")) return; //quitamos los campos de la tabla
                          if(name.includes("secretaria")) return;
                          if(name.includes("direccion")) return; 
                          if(name.includes("nivel")) return; 
                          if(name.includes("dependencia")) return;
//                          if(name.includes("folio")) return; 
                          const campo = document.querySelector(`[name="${name}"]`);
                          if (!campo) return;
                          
    campo.value = data[name];

    if (campo.tagName === "TEXTAREA") {
      campo.style.height = "auto";
      campo.style.height = campo.scrollHeight + "px";
    }
  });
let folioValor = document.getElementById("folioInput");
 folioValor.value=folioActual;


      
      // ⬇️ Ahora sí, restaurar la tabla
      restaurarTabla(data);
document.querySelectorAll('[id^="Espacio_Visible_T2R"]').forEach(campo=>{
     let edificioI=campo.dataset.edificio;
     let nivelI=campo.dataset.nivel;
     let espacioI=campo.dataset.espacio;
     let espacioInput=campo.dataset.espacio2;
     let inputEdificioS=document.getElementById(edificioI);
     let inputNivelS   =document.getElementById(nivelI);   
     let inputEspacioS =document.getElementById(espacioI);
     let inputEspacioI =document.getElementById(espacioInput);  
     inputEspacioI.value=inputEdificioS.textContent+"-"+inputNivelS.textContent+"-"+inputEspacioS.textContent+" "+campo.value;

});
      
actualizarOpcionesProgramas();

actualizarOpcionesCotizacion1();
actualizarOpcionesCotizacion2();
actualizarOpcionesEdificio();
actualizarSelects(data);
compartirValoresinputToSelects();
restaurarClavesTabla2(data);

actualizarOpcionesEspacios(data);

// compartirValoresSelects();


      document.querySelectorAll("textarea.auto-expand").forEach(textarea => {
    textarea.style.height = "auto";
    textarea.style.height = textarea.scrollHeight + "px";
});


document
    .querySelectorAll(".Tabla4 .unitario")
    .forEach(precioInput => {
        precioTotalMasIVA(precioInput);
    });




document.querySelectorAll(".check-verificacion").forEach(check => {
    let selects=["botonMenu_T4R"]
    let campo = document.querySelector(`[name="${check.dataset.campo}"]`);
    if (!campo){
          campo = document.querySelector(`[id="${check.dataset.campo}"]`);
        if (!campo) return;  
    } ;


    campo.readOnly = check.value === true || check.value === "true";
        

    if (campo.tagName === "SELECT") {

        // Caso SELECT
        campo.disabled = check.value === true ||
        check.value === "true";

    }
    
//    if(selects.includes(check.dataset.campo)){
       if (
    selects.some(prefijo =>
        check.dataset.campo?.startsWith(prefijo)
    )
) {
//         campo.disabled = check.value === true ||
//        check.value === "true";

       if((check.value === true)||(check.value === "true")){

            campo.classList.add("paso");
        }else{
            campo.classList.remove("paso");
        };  


    };

});


//document.getElementById("especificaciones").readOnly =    data.especificacionesRO ?? false;

      
const ejemplos = json.ejemplos;
    for(let index=1;index<3;index++){
   document.getElementById(`ProgramasE${index}`).textContent=ejemplos[`ProgramasE${index}`];   
   document.getElementById(`UsuariosHAnio2E${index}`).textContent=ejemplos[`UsuariosHAnio2E${index}`];
   document.getElementById(`UsuariosMAnio2E${index}`).textContent=ejemplos[`UsuariosMAnio2E${index}`];
   document.getElementById(`UsuariosHAnio3E${index}`).textContent=ejemplos[`UsuariosHAnio3E${index}`];
   document.getElementById(`UsuariosMAnio1E${index}`).textContent=ejemplos[`UsuariosMAnio1E${index}`];
   document.getElementById(`UsuariosMAnio3E${index}`).textContent=ejemplos[`UsuariosMAnio3E${index}`];
   document.getElementById(`UsuariosHAnio4E${index}`).textContent=ejemplos[`UsuariosHAnio4E${index}`];
   document.getElementById(`UsuariosMAnio4E${index}`).textContent=ejemplos[`UsuariosMAnio4E${index}`];
   document.getElementById(`UsuariosHAnio1E${index}`).textContent=ejemplos[`UsuariosHAnio1E${index}`];
   document.getElementById(`UsuariosHAnio5E${index}`).textContent=ejemplos[`UsuariosHAnio5E${index}`];
   document.getElementById(`UsuariosMAnio5E${index}`).textContent=ejemplos[`UsuariosMAnio5E${index}`];

 document.getElementById(`NumProfE${index}`         ).textContent=ejemplos[`NumProfE${index}`];
 document.getElementById(`UsuariosAHAnio1E${index}`).textContent=ejemplos[`UsuariosAHAnio1E${index}`];
 document.getElementById(`UsuariosAMAnio1E${index}`).textContent=ejemplos[`UsuariosAMAnio1E${index}`];
 document.getElementById(`UsuariosAHAnio2E${index}`).textContent=ejemplos[`UsuariosAHAnio2E${index}`];
 document.getElementById(`UsuariosAMAnio2E${index}`).textContent=ejemplos[`UsuariosAMAnio2E${index}`];
 document.getElementById(`UsuariosAHAnio3E${index}`).textContent=ejemplos[`UsuariosAHAnio3E${index}`];
 document.getElementById(`UsuariosAMAnio3E${index}`).textContent=ejemplos[`UsuariosAMAnio3E${index}`];
 document.getElementById(`UsuariosAHAnio4E${index}`).textContent=ejemplos[`UsuariosAHAnio4E${index}`];
 document.getElementById(`UsuariosAMAnio4E${index}`).textContent=ejemplos[`UsuariosAMAnio4E${index}`];
 document.getElementById(`UsuariosAHAnio5E${index}`).textContent=ejemplos[`UsuariosAHAnio5E${index}`];
 document.getElementById(`UsuariosAMAnio5E${index}`).textContent=ejemplos[`UsuariosAMAnio5E${index}`];

document.getElementById(`Edificio_T2E${index}`).textContent= ejemplos[`Edificio_T2E${index}`];
document.getElementById(`Nivel_T2E${index}`   ).textContent= ejemplos[`Nivel_T2E${index}`   ];
document.getElementById(`Espacio_T2E${index}` ).textContent= ejemplos[`Espacio_T2E${index}` ];
document.getElementById(`Largo_T2E${index}`   ).textContent= ejemplos[`Largo_T2E${index}`   ];
document.getElementById(`Ancho_T2E${index}`   ).textContent= ejemplos[`Ancho_T2E${index}`   ];
document.getElementById(`Alumnos_T2E${index}` ).textContent= ejemplos[`Alumnos_T2E${index}` ];
document.getElementById(`Horas_T2E${index}`   ).textContent= ejemplos[`Horas_T2E${index}`   ];

document.getElementById(`Edificio_T3E${index}`).textContent       = ejemplos[`Edificio_T3E${index}`];
document.getElementById(`MetrosCuadrados_T3E${index}`).textContent= ejemplos[`MetrosCuadrados_T3E${index}`];


document.getElementById(`ProgramaAcademico_T4E${index}`).textContent= ejemplos[`ProgramaAcademico_T4E${index}`];              
document.getElementById(`Espacio_T4E${index}`).textContent= ejemplos[`Espacio_T4E${index}`];         
document.getElementById(`Clave_T4E${index}`).textContent= ejemplos[`Clave_T4E${index}`];       
document.getElementById(`Equipo_T4E${index}`).textContent= ejemplos[`Equipo_T4E${index}`];        
document.getElementById(`Cantidad_T4E${index}`).textContent= ejemplos[`Cantidad_T4E${index}`];         
document.getElementById(`Especificaciones_T4E${index}`).textContent= ejemplos[`Especificaciones_T4E${index}`];         
document.getElementById(`Justificacion_T4E${index}`).textContent= ejemplos[`Justificacion_T4E${index}`];      






document.getElementById(`PrecioUnitario_T4E${index}`).textContent= formatoMilesNumero(ejemplos[`PrecioUnitario_T4E${index}`]);

const precio = numeroSinFormato(
    ejemplos[`PrecioUnitario_T4E${index}`]
);

const cantidad = numeroSinFormato(
    ejemplos[`Cantidad_T4E${index}`]
);

// alert(cantidad);
const total = precio * cantidad * 1.16;
//  alert(precio);
document.getElementById(
    `PrecioTotal_T4E${index}`
).textContent = formatoMilesNumero(total);

document.getElementById(`NombreArch_T4E${index}`).textContent= ejemplos[`NombreArch_T4E${index}`];     

document.getElementById(`Cotizacion_T4E${index}`).textContent= ejemplos[`Cotizacion_T4E${index}`];       
document.getElementById(`PrecioUnitario2_T4E${index}`).textContent=formatoMilesNumero(ejemplos[`PrecioUnitario2_T4E${index}`]);


const precio2 = numeroSinFormato(ejemplos[`PrecioUnitario2_T4E${index}`]
);

//document.getElementById(`PrecioTotal2_T4E${index}`).textContent = formatoMilesNumero(precio2 * cantidad * 1.16);

const total2 = precio2 * cantidad * 1.16;
//  alert(precio);
document.getElementById(`PrecioTotal2_T4E${index}`).textContent = formatoMilesNumero(total2);






// document.getElementById(`PrecioTotal2_T4E${index}`).textContent= numeroSinFormato(ejemplos[`PrecioUnitario2_T4E${index}`])*numeroSinFormato(ejemplos[`Cantidad_T4E${index}`])*1.16



document.getElementById(`NombreArch2_T4E${index}`).textContent= ejemplos[`NombreArch2_T4E${index}`];  
document.getElementById(`Cotizacion2_T4E${index}`).textContent=ejemplos[`Cotizacion2_T4E${index}`];


document.getElementById(`ProgramaAcademico_T5E${index}`).textContent=ejemplos[`ProgramaAcademico_T5E${index}`];
document.getElementById(`Espacio_T5E${index}`).textContent=ejemplos[`Espacio_T5E${index}`]                     ;
document.getElementById(`Equipo_T5E${index}`).textContent=ejemplos[`Equipo_T5E${index}`]                        ;
document.getElementById(`Especificaciones_T5E${index}`).textContent=ejemplos[`Especificaciones_T5E${index}`]  ;
document.getElementById(`MalEstado_T5E${index}`).textContent=ejemplos[`MalEstado_T5E${index}`]               ;
document.getElementById(`BuenEstado_T5E${index}`).textContent=ejemplos[`BuenEstado_T5E${index}`]                ;
document.getElementById(`EstadoRegular_T5E${index}`).textContent=ejemplos[`EstadoRegular_T5E${index}`]            ;

}



      document.querySelectorAll("#tablaBody tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
                           activarAutoExpand(fila);
      });
      document.querySelectorAll("#tablaBody1_1 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
                           activarAutoExpand(fila);
      });
      document.querySelectorAll("#tablaBody2 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
                           activarAutoExpand(fila);
      });
      document.querySelectorAll("#tablaBody3 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
                           activarAutoExpand(fila);
      });
      document.querySelectorAll("#tablaBody4 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
                           activarAutoExpand(fila);
      });
      document.querySelectorAll("#tablaBody5 tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
                           activarAutoExpand(fila);
      });

/*alert(
    "Programa T4: " +
    document.getElementById("ProgramaAcademico_T4R1").value +
    "\nEspacio T4: " +
    document.getElementById("Espacio_T4R1").value +
    "\nEquipo T4: " +
    document.getElementById("nombredelEquipo_T4R1").value
);

*/
tbody4.addEventListener("change",function (e) {

    if (
        !e.target.name?.startsWith("precio_T4R") &&
  //      !e.target.id?.startsWith("ProgramaAcademico_Select_T4R")&&
        !e.target.name?.startsWith("precio2_T4R")&&
        !e.target.name?.startsWith("cantidad_T4R")

    ) return;
    
    
    let precioInputF=e.target;
           precioTotalMasIVA(precioInputF);
    const precios = document.querySelectorAll(`[data-cant="${precioInputF.id}"]`);    
    precios.forEach(element => {
                                   precioTotalMasIVA(element);
                               });


});

      
document.querySelectorAll(
    "#tablaBody5 [data-relleno]").forEach(campo=>{
                  let origen;                   
                  origen = document.getElementById(campo.dataset.relleno);
                  if (!origen) return;
                  campo.value=origen.value;
    });




            
               

      

  terminarEstadoCarga("Cargando solicitud por folio");
  alert("📂  datos de la solicitud cargados correctamente");
  let formularioVisible=document.getElementById("tablasFrame");

  formularioVisible.classList.remove("paso");
  folioActual = folio;
  folioCargado = true;

} catch (e) {
    terminarEstadoCarga("Cargando solicitud por folio");
    alert("⚠️ Error de conexión al cargar los datos");
}
  

}

//   activarAutoExpand(fila);





document
    .getElementById("cargarDependencia")
    .addEventListener("click", cargarDatosPorFolio);






//---------------------------GuardarBorrador--------------------------------------------------


//-----------------------------Funcion-------------------------------------
let ultimoBorradorGuardado = "";
let temporizadorAutoguardado ;



//--------------------------------Funcion Guardar Borrador---------------------------------------

async function guardarBorradorAutomatico(mostrarAlerta = false) {

 if (!folioCargado) {
        return;
    }


const form = document.getElementById("miFormulario");
  const formData = new FormData(form);

  const data = {};


  //------------------------------separar cotizaciones----------------------------

const nombresConfirmados = {
    1: new Set(),
    2: new Set()
};

// Reconocer las cotizaciones previamente confirmadas
Object.entries(nombresCotizacionesActuales).forEach(
    ([claveNombre, nombre]) => {

        const match = claveNombre.match(
            /^nombreCotizacion(2)?_TCR(\d+)$/
        );

        if (!match) return;

        const grupo = match[1] ? 2 : 1;
        const fila = match[2];

        const claveURL =
            `urlCotizacionAdquisicionG${grupo}_TCR${fila}`;

        const urlConfirmada =
            urlCotizacionesActuales[claveURL];

        if (urlConfirmada && nombre) {
            nombresConfirmados[grupo].add(
                String(nombre).trim()
            );
        }
    }
);


//-------------------------------------------------------------------------------------------



  formData.forEach((value, key) => {
      
     if (value instanceof File) return;

    // Nombres de la tabla de cotizaciones
    const match = key.match(
        /^nombreCotizacion(2)?_TCR(\d+)$/
    );

    if (match) {

        const grupo = match[1] ? 2 : 1;
        const fila = match[2];

        const claveURL =
            `urlCotizacionAdquisicionG${grupo}_TCR${fila}`;

        const urlAnterior =
            urlCotizacionesActuales[claveURL] || "";

        const nombreAnterior =
            nombresCotizacionesActuales[key] || "";

        data[key] =
            urlAnterior && nombreAnterior
                ? nombreAnterior
                : "";

        return;
    }

    // Asociaciones de cotizaciones en Tabla 4
    const matchT4 = key.match(
        /^nombreCotizacion(2)?_T4R\d+$/
    );

    if (matchT4) {

        const grupo = matchT4[1] ? 2 : 1;
        const nombre = String(value).trim();

        data[key] = nombresConfirmados[grupo].has(nombre)
            ? nombre
            : "";

        return;
    }
    



    



    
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


data.__filasP=document.querySelectorAll(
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
 
 
 
 
 
  // if(folioActual==null){
 //            folioActual = generarFolio();
 // }
  data.__folio = folioActual;
  data.edicion=edicionActual;

const borradorActual = JSON.stringify(data);
if (!mostrarAlerta && borradorActual === ultimoBorradorGuardado) {
    return;
}






try {

const partes = dividirData(data);



const res = await fetch(direccionEnlace, {
      method: "POST",
      body: JSON.stringify({
       action:"guardarBorrador",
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
  
// ---------------Nuevo------------------------------------------- 

  const json = await res.json();
if (json.success) {

    ultimoBorradorGuardado = borradorActual;

    if (mostrarAlerta) {
    
                       alert(`✅ Borrador  de la dependencia ${data.dependencia} guardado correctamente. Recuerda que tu solicitud esta para : ${data.tipoDeSolicitud}`);
    }else{
                 mostrarEstadoGuardado("✅ Borrador guardado automáticamente");
    }
    
    
    } else {
                if (mostrarAlerta) {  

                       alert("⚠️ Error al guardar el borrador: " + json.message);
                }else{
                        mostrarEstadoGuardado("⚠ Error al guardar");

                }           
    }
  } catch (e) {
            if (mostrarAlerta) {
                                alert("⚠️ Error de conexión al guardar el borrador"+e.message);
            }else{
                                mostrarEstadoGuardado("⚠ Error de conexión");
            }

}

};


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
 
 

 


  const filas1   = data.__filas1 || 5;
  const filas1_1 = data.__filas1_1 || 5;
  const filas2   = data.__filas2 || 5;
  const filas3   = data.__filas3 || 5;
  const filasP   = data.__filasP || 5;
  const filasC   = data.__filasC || 5;
  const filas4   = data.__filas4 || 5;
  const filas5   = data.__filas5 || 5;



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

  tbody.innerHTML = `<tr class="ejemplo">
                                                                             <td title="Numero de Fila" class="ejemplo">
                                                                                      Ejemplo                                  
                                                                              </td> 

                                                                             <td title="ProgramasE1" id="ProgramasE1" class="ejemplo">
                                                                                   
                                                                              </td>
                                                          
                                                                              <td id="UsuariosHAnio1E1" title="Matrícula Hombres 1" class="ejemplo">
                                                                                
                                                                              </td>   
                                          
                                                                              <td id="UsuariosMAnio1E1" title="Matrícula Mujeres 1" class="ejemplo">
                                                                                   
                                                                              </td>
                                                                              <td id="UsuariosHAnio2E1" title="Matrícula Hombres 2" class="ejemplo">
                                                                                  
                                                                              </td>
                                                                              <td  id="UsuariosMAnio2E1" title="Matrícula Mujeres 2" class="ejemplo">
                                                                                  
                                                                              </td>
                                          
                                                                              <td id="UsuariosHAnio3E1" title="Matrícula Hombres 3" class="ejemplo">
                                                                                
                                                                             </td>
                                                                              <td  id="UsuariosMAnio3E1" title="Matrícula Mujeres 3" class="ejemplo">  
                                                                             </td>
                                                                             <td id="UsuariosHAnio4E1" title="Matrícula Hombres 4" class="ejemplo">
                                                                               
                                                                             </td>
                                                                              <td  id="UsuariosMAnio4E1" title="Matrícula Mujeres 4" class="ejemplo">  
                                                                             </td>
                                                                             <td id="UsuariosHAnio5E1" title="Matrícula Hombres 5" class="ejemplo">
                                                                                 
                                                                             </td>
                                                                              <td  id="UsuariosMAnio5E1" title="Matrícula Mujeres 5" class="ejemplo">  
                                                                             </td>

                                                                         </tr> 

                                                                            <tr class="ejemplo">
                                                                               <td title="Numero de Fila" class="ejemplo">
                                                                                                                        
                                                                              </td>
                                                                              <td title="ProgramasE2" id="ProgramasE2" class="ejemplo">
                                                                                   
                                                                              </td>
                                                          
                                                                              <td id="UsuariosHAnio1E2" title="Matrícula Hombres 1" class="ejemplo">
                                                                                
                                                                              </td>   
                                          
                                                                              <td id="UsuariosMAnio1E2" title="Matrícula Mujeres 1" class="ejemplo">
                                                                                   
                                                                              </td>
                                                                              <td id="UsuariosHAnio2E2" title="Matrícula Hombres 2" class="ejemplo">
                                                                                  
                                                                              </td>
                                                                              <td  id="UsuariosMAnio2E2" title="Matrícula Mujeres 2" class="ejemplo">
                                                                                  
                                                                              </td>
                                          
                                                                              <td id="UsuariosHAnio3E2" title="Matrícula Hombres 3" class="ejemplo">
                                                                                
                                                                             </td>
                                                                              <td  id="UsuariosMAnio3E2" title="Matrícula Mujeres 3" class="ejemplo">  
                                                                             </td>
                                                                             <td id="UsuariosHAnio4E2" title="Matrícula Hombres 4" class="ejemplo">
                                                                               
                                                                             </td>
                                                                              <td  id="UsuariosMAnio4E2" title="Matrícula Mujeres 4" class="ejemplo">  
                                                                             </td>
                                                                             <td id="UsuariosHAnio5E2" title="Matrícula Hombres 5" class="ejemplo">
                                                                                 
                                                                             </td>
                                                                              <td  id="UsuariosMAnio5E2" title="Matrícula Mujeres 5" class="ejemplo">  
                                                                             </td>

                                                                         </tr>` ;

tbody1.innerHTML = `<tr class="ejemplo">
                                                                              <td title="Numero de Fila" class="ejemplo">
                                                                                                                        
                                                                              </td>

                                                                               <td title="Número de Profesores Superior y Posgrado  "    id="NumProfE1" class="ejemplo">
                                                                                   Número de Profesores Superior y Posgrado     
                                                                              </td>
                                                          
                                                                              <td   id="UsuariosAHAnio1E1" title="Número de Profesores y Administrativos Hombres 1"  class="ejemplo" >
                                                                              </td>
                                                                                <td id="UsuariosAMAnio1E1" title="Número de Profesores y Administrativos Mujeres 1" class="ejemplo">
                                                                                   
                                                                              </td>
                                                                              <td   id="UsuariosAHAnio2E1" title="Número de Profesores y Administrativos Hombres 2" class="ejemplo">
                                                                                  
                                                                             </td>
                                                                              <td   id="UsuariosAMAnio2E1" title="Número de Profesores y Administrativos Mujeres 2" class="ejemplo">
                                                                                  
                                                                             </td>
                                                                             <td    id="UsuariosAHAnio3E1" title="Número de Profesores y Administrativos Hombres 3" class="ejemplo">
                                                                                  
                                                                             </td>
                                                                              <td   id="UsuariosAMAnio3E1" title="Número de Profesores y Administrativos Mujeres 3"class="ejemplo">
                                                                                  
                                                                             </td>
                                                                              <td id="UsuariosAHAnio4E1" title="Número de Profesores y Administrativos Hombres 4"class="ejemplo">
                                                                                  
                                                                             </td>
                                                                              <td   id="UsuariosAMAnio4E1" title="Número de Profesores y Administrativos Mujeres 4"class="ejemplo">
                                                                                  
                                                                             </td>
                                                                              <td  id="UsuariosAHAnio5E1" title="Número de Profesores y Administrativos Hombres 5"class="ejemplo">
                                                                                  
                                                                             </td>
                                                                              <td   id="UsuariosAMAnio5E1" title="Número de Profesores y Administrativos Mujeres 5"class="ejemplo">
                                                                                  
                                                                             </td>

                                                                         </tr>
                                                                         <tr class="ejemplo">
                                                                              <td title="Numero de Fila" class="ejemplo">
                                                                                                                        
                                                                              </td>
                                                                              <td title="Número de Profesores Superior y Posgrado  " id="NumProfE2" class="ejemplo">
                                                                                   Número de Profesores Superior y Posgrado     
                                                                              </td>
                                                          
                                                                              <td id="UsuariosAHAnio1E2" title="Número de Profesores y Administrativos Hombres 1" class="ejemplo">
                                                                              </td>
                                                                                <td id="UsuariosAMAnio1E2" title="Número de Profesores y Administrativos Mujeres 1" class="ejemplo">
                                                                              
                                                                              </td>
                                                                              <td id="UsuariosAHAnio2E2" title="Número de Profesores y Administrativos Hombres 2" class="ejemplo">
                                                                                 
                                                                             </td>
                                                                              <td  id="UsuariosAMAnio2E2" title="Número de Profesores y Administrativos Mujeres 2" class="ejemplo">
                                                                                 
                                                                             </td>
                                                                             <td id="UsuariosAHAnio3E2" title="Número de Profesores y Administrativos Hombres 3" class="ejemplo">
                                                                                  
                                                                             </td>
                                                                              <td  id="UsuariosAMAnio3E2" title="Número de Profesores y Administrativos Mujeres 3" class="ejemplo">
                                                                                  
                                                                             </td>
                                                                              <td id="UsuariosAHAnio4E2" title="Número de Profesores y Administrativos Hombres 4" class="ejemplo">
                                                                                  
                                                                             </td>
                                                                              <td  id="UsuariosAMAnio4E2" title="Número de Profesores y Administrativos Mujeres 4" class="ejemplo">
                                                                                  
                                                                             </td>
                                                                              <td id="UsuariosAHAnio5E2" title="Número de Profesores y Administrativos Hombres 5" class="ejemplo">
                                                                                  
                                                                             </td>
                                                                              <td  id="UsuariosAMAnio5E2" title="Número de Profesores y Administrativos Mujeres 5" class="ejemplo">
                                                                                  
                                                                             </td>
                                                                             </tr>
                                                                             `;
  tbody2.innerHTML = `<tr class="ejemplo">
                                                                   <td title="Numero de Fila" >
                                                                   Ej.                                                     
                                                                   </td>

                                                                   <td title="LOC" id="LOC_Edificio_T2E1" class="ejemplo">
                                                                                                                        
                                                                   </td>

                                                                   <td title="Edificio" id="Edificio_T2E1" class="ejemplo">
                                                                         
                                                                   </td>
                                               
                                                                   <td title="Nivel" id="Nivel_T2E1" class="ejemplo">
                                                                      
                                                                   </td>   
                                                                   
                                                                   
                                                                   <td title="LOC" id="LOC_Espacio_T2E2" class="ejemplo">
                                                                                                                        
                                                                   </td>

                                                                   <td title="Espacio" id="Espacio_T2E1" class="ejemplo">
                                                                   </td>
                                                                   <td title="Largo" id="Largo_T2E1" class="ejemplo">
                                                                   </td>
                                                                   <td title="Ancho" id="Ancho_T2E1" class="ejemplo">
                                                                   </td>
                               
                                                                   <td title="Alumnos" id="Alumnos_T2E1" class="ejemplo">
                                                                   </td> 
                                                                   
                                                                   <td title="HorasServicio" id="Horas_T2E1" class="ejemplo">
                                                                   </td>
                               
                                                                   
                                                              </tr>
                               
                                                              <tr class="ejemplo">
                                                                 <td title="Numero de Fila" >
                                                                   Ej.                                                     
                                                                   </td>

                                                                   <td title="LOC" id="LOC_Edificio_T2E2" class="ejemplo">
                                                                                                                        
                                                                   </td>
                                                                   <td title="Edificio" id="Edificio_T2E2" class="ejemplo">
                                                                          
                                                                   </td>
                                               
                                                                   <td title="Nivel" id="Nivel_T2E2" class="ejemplo">
                                                                        
                                                                   </td>   
                                                                   
                                                                   <td title="LOC" id="LOC_Espacio_T2E2" class="ejemplo">
                                                                                                                        
                                                                   </td>

                                                                   <td title="Espacio" id="Espacio_T2E2" class="ejemplo">
                                                                        
                                                                   </td>
                                                                   <td title="Largo" id="Largo_T2E2" class="ejemplo">
                                                                   </td>
                                                                   <td title="Ancho" id="Ancho_T2E2" class="ejemplo">
                                                                       
                                                                   </td>
                               
                                                                   <td title="Alumnos" id="Alumnos_T2E2" class="ejemplo">
                                                                       
                                                                   </td> 
                                                                   
                                                                   <td title="HorasServicio" id="Horas_T2E2" class="ejemplo">
                                                                       
                                                                   </td>
                                                              </tr>`;
  tbody3.innerHTML = `<tr class="ejemplo">
                                                                <td title="Numero de Fila" class="ejemplo">
                                                                                                                        
                                                                              </td>

                                                                 <td title="Edificio" id="Edificio_T3E1" class="ejemplo">
                                                                          
                                                                 </td>
                                             
                                                                 <td title="MetrosCuadrados" id="MetrosCuadrados_T3E1" class="ejemplo">
                                                                       
                                                                 </td>   
                                                                 
                                                                 
                                                            </tr>
                                                            <tr class="ejemplo">
                                                                 <td title="Numero de Fila" class="ejemplo">
                                                                                                                        
                                                                              </td>
                                                                 <td title="Edificio" id="Edificio_T3E2" class="ejemplo">
                                                                       
                                                                 </td>
                                             
                                                                 <td title="MetrosCuadrados" id="MetrosCuadrados_T3E2" class="ejemplo">
                                                                       
                                                                 </td>   
                                                                 
                                                                 
                                                            </tr>`;
  tbodyC.innerHTML = ``;

  tbody4.innerHTML = `<tr class="ejemplo">
                                                                     <td title="Numero de Fila" class="ejemplo">
                                                                                                                        
                                                                     </td>
                                                                    <td title="ProgramaAcadémico" id="ProgramaAcademico_T4E1" class="ejemplo">
                                                                         Programa Académico  , Programas académicos, servicios o actividades que realiza la dependencia.     
                                                                    </td>                                                                                                             
                                                                                                              
                                                                    <td title="Espacio" title="Espacio" id="Espacio_T4E1" class="ejemplo">
                                                                         Espacio                                                                                                             
                                                                    </td>                                                                                                                
                                                                                                                                             
                                                                    <td title="Clave"  id="Clave_T4E1" class="ejemplo">
                                                                         Clave CUCOP                                                                                                             
                                                                    </td>                                                                                                             
                                                                    <td title="Equipo"  id="Equipo_T4E1" class="ejemplo">
                                                                        Nombre genérico del equipo                                                                                                             
                                                                    </td>                                                                                                             
                                                                    <td title="Cantidad"  id="Cantidad_T4E1" class="ejemplo">
                                                                        Cantidad Equipos solicitados                                                                                                              
                                                                    </td>                                                                                                             
                                                                                                                                             
                                                                    <td title=" Especificaciones Técnicas del Equipo"  class="ejemplo">
                                                                                
                                                                                      <textarea
                                                                                                           id="Especificaciones_T4E1"
                                                                                                           name="especificaciones_T4E1"
                                                                                                           class="input_tabla expandible ejemplo"
                                                                                                           rows="1"
                                                                                                           style="resize:none;"
                                                                                                           aria-label="Especificaciones"
                                                                                                           readonly
                                                                                                           >
                                                                                       </textarea>                                                                                                              
                                                                    </td>                                                                                                              
                                                                                                                                                                                 
                                                                    <td title="Justificación (Equipo no Existente, Sustitución o Complemento)"  class="ejemplo">
                                                                                      
                                                                                   <textarea
                                                                                                           id="Justificacion_T4E1"
                                                                                                           name="Justificacion_T4E1"
                                                                                                           class="input_tabla expandible ejemplo"
                                                                                                           rows="1"
                                                                                                           style="resize:none;"
                                                                                                           aria-label="Justificacion Ejemplo"
                                                                                                           readonly
                                                                                                           >
                                                                                       </textarea>

                                                                    </td>                                                                                                             
                                                                                                                                                                                 
                                                                                                                                                                                                                          
                                                                                                                                                                                                                          
                                                                    <td title="Precio unitario Adquisición Alternativa 1 (Sin IVA)" id="PrecioUnitario_T4E1" class="ejemplo">
                                                                        Precio unitario Adquisición Alternativa 1 (Sin IVA)                                                                                                                                                                                                                          
                                                                    </td>                                                                                                             
                                                                         
                                                                    <td title="Precio Total con IVA Alternativa 1 (Sin IVA)" id="PrecioTotal_T4E1" class="ejemplo">
                                                                                                                                                                                                                                                                                                  
                                                                    </td>

                                                                    <td title="Nombre del Archivo de la Cotización de Adquisición" id="NombreArch_T4E1" class="ejemplo">
                                                                        Nombre de la Cotización (En la tabla anterior)                                                                                                             
                                                                    </td>                                                                                                             
                                                                                                                                                                                                                          
                                                                                                                                                                                                                          
                                                                    <td title="Cotización de Adquisición" id="Cotizacion_T4E1" class="ejemplo paso">
                                                                        Cotización de Adquisición                                                                                                             
                                                                    </td>                                                                                                             
                                                                                                                                                                                 
                                                                    <td title="Precio unitario Adquisición Alternativa 2 (Sin IVA)" id="PrecioUnitario2_T4E1" class="ejemplo">
                                                                        Precio unitario Adquisición Alternativa 2 (Sin IVA)                                                                                                             
                                                                    </td>                                                                                                             
                                                                         
                                                                    <td title="Precio Total con IVA Alternativa 2 (Sin IVA)" id="PrecioTotal2_T4E1" class="ejemplo">
                                                                                                                                                                                                                                                                                                  
                                                                    </td>

                                                                    <td title="Nombre del Archivo de la Cotización de Adquisición 2" id="NombreArch2_T4E1" class="ejemplo">
                                                                        Nombre de la Cotización 2 (En la tabla anterior)                                                                                                             
                                                                    </td>                                                                                                                
                                                                                                             
                                                                    <td title="Cotización de Adquisición 2" id="Cotizacion2_T4E1" class="ejemplo paso">
                                                                        Cotización de Adquisición 2                                                                                                             
                                                                    </td>                                                                                                             
                                                                                                                                                                                 
                                                               </tr>                                                                                                              


                                                               <tr class="ejemplo">
                                                                     <td title="Numero de Fila" class="ejemplo">
                                                                                                                        
                                                                    </td>
                                                                    <td title="ProgramaAcadémico" id="ProgramaAcademico_T4E2" class="ejemplo">
                                                                         Programa Académico  , Programas académicos, servicios o actividades que realiza la dependencia.     
                                                                    </td>                                                                                                             
                                                                                                              
                                                                    <td title="Espacio" title="Espacio" id="Espacio_T4E2" class="ejemplo">
                                                                         Espacio                                                                                                             
                                                                    </td>                                                                                                                
                                                                                                                                             
                                                                    <td title="Clave"  id="Clave_T4E2" class="ejemplo">
                                                                         Clave CUCOP                                                                                                             
                                                                    </td>                                                                                                             
                                                                    <td title="Equipo"  id="Equipo_T4E2" class="ejemplo">
                                                                        Nombre genérico del equipo                                                                                                             
                                                                    </td>                                                                                                             
                                                                    <td title="Cantidad"  id="Cantidad_T4E2" class="ejemplo">
                                                                        Cantidad Equipos solicitados                                                                                                              
                                                                    </td>                                                                                                             
                                                                                                                                             
                                                                    <td title=" Especificaciones Técnicas del Equipo"  class="ejemplo">
                                                                                           <textarea
                                                                                                            id="Especificaciones_T4E2"
                                                                                                           name="especificaciones_T4E2"
                                                                                                           class=" input_tabla expandible ejemplo"
                                                                                                           rows="1"
                                                                                                           style="resize:none;"
                                                                                                           aria-label="Especificaciones"
                                                                                                           readonly
                                                                                                           >
                                                                                       </textarea>                                                                                                           
                                                                    </td>                                                                                                              
                                                                                                                                                                                 
                                                                    <td title="Justificación (Equipo no Existente, Sustitución o Complemento)"  class="ejemplo">
                                                                                                
                                                                                                    <textarea
                                                                                                           id="Justificacion_T4E2"
                                                                                                           name="Justificacion_T4E2"
                                                                                                           class="input_tabla expandible ejemplo"
                                                                                                           rows="1"
                                                                                                           style="resize:none;"
                                                                                                           aria-label="Justificacion Ejemplo"
                                                                                                           readonly
                                                                                                           >
                                                                                       </textarea>
                                                                                        
                                                                    </td>                                                                                                             
                                                                                                                                                                                 
                                                                                                                                                                                                                          
                                                                                                                                                                                                                          
                                                                    <td title="Precio unitario Adquisición Alternativa 1 (Sin IVA)" id="PrecioUnitario_T4E2" class="ejemplo">
                                                                        Precio unitario Adquisición Alternativa 1 (Sin IVA)                                                                                                                                                                                                                          
                                                                    </td>                                                                                                             
                                                                    
                                                                    <td title="Precio Total con IVA Alternativa 1 (Sin IVA)" id="PrecioTotal_T4E2" class="ejemplo">
                                                                                                                                                                                                                                                                                                  
                                                                    </td>

                                                                    <td title="Nombre del Archivo de la Cotización de Adquisición" id="NombreArch_T4E2" class="ejemplo">
                                                                        Nombre de la Cotización (En la tabla anterior)                                                                                                             
                                                                    </td>                                                                                                             
                                                                                                                                                                                                                          
                                                                                                                                                                                                                          
                                                                    <td title="Cotización de Adquisición" id="Cotizacion_T4E2" class="ejemplo paso">
                                                                        Cotización de Adquisición                                                                                                             
                                                                    </td>                                                                                                             
                                                                                                                                                                                 
                                                                    <td title="Precio unitario Adquisición Alternativa 2 (Sin IVA)" id="PrecioUnitario2_T4E2" class="ejemplo">
                                                                        Precio unitario Adquisición Alternativa 2 (Sin IVA)                                                                                                             
                                                                    </td>                                                                                                             
                                                                    
                                                                    <td title="Precio Total con IVA Alternativa 2 (Sin IVA)" id="PrecioTotal2_T4E2" class="ejemplo">
                                                                                                                                                                                                                                                                                                  
                                                                    </td>
                                                                    
                                                                    <td title="Nombre del Archivo de la Cotización de Adquisición 2" id="NombreArch2_T4E2" class="ejemplo">
                                                                        Nombre de la Cotización 2 (En la tabla anterior)                                                                                                             
                                                                    </td>                                                                                                                
                                                                                                             
                                                                    <td title="Cotización de Adquisición 2" id="Cotizacion2_T4E2" class="ejemplo paso">
                                                                        Cotización de Adquisición 2                                                                                                             
                                                                    </td>                                                                                                             
                                                                                                                                                                                 
                                                               </tr>`;
  tbody5.innerHTML = `<tr class="ejemplo">
                                                                    <td title="Numero de Fila"  class="ejemplo">
                                                                                                                        
                                                                 </td>
                                                                    <td title="ProgramaAcadémico" id="ProgramaAcademico_T5E1" class="ejemplo" >                                                                                                                                                                                              
                                                                         Programa Académico  , Programas académicos, servicios o actividades que realiza la dependencia.                                                                                                                                                                                                   
                                                                    </td>                                                                                                                                                                                              
                                                                                                                                                                                                                                              
                                                                    <td title="Espacio" id="Espacio_T5E1" class="ejemplo">                                                                                                                                                                                              
                                                                         Espacio                                                                                                                                                                                              
                                                                    </td>                                                                                                                                                                                                 
                                                                                                                                                                                                                              
                                                                                                                                                                                                                                                                  
                                                                    <td title="Equipo" id="Equipo_T5E1" class="ejemplo">                                                                                                                                                                                              
                                                                        Nombre genérico del equipo                                                                                                                                                                                              
                                                                    </td>                                                                                                                                                                                              
                                                                                                                                                                                                                                                                  
                                                                    <td title=" Especificaciones y Desempeño Operativo"  class="ejemplo">                                                                                                                                                                                              
                                                                                            <textarea
                                                                                                            id="Especificaciones_T5E1"
                                                                                                           name="Especificaciones_T5E1"
                                                                                                           class="input_tabla expandible ejemplo"
                                                                                                           rows="1"
                                                                                                           style="resize:none;"
                                                                                                           aria-label="Especificaciones"
                                                                                                           readonly
                                                                                                           >
                                                                                       </textarea>                                                                                                                                                                                              
                                                                    </td>                                                                                                                                                                                               
                                                                                                                                                                                                                                                                  
                                                                    <td title="Cuantos equipos en mal estado (obsoletos, a remplazar)" id="MalEstado_T5E1" class="ejemplo">                                                                                                                                                                                              
                                                                         Cuantos equipos en mal estado (obsoletos, a remplazar)                                                                                                                                                                                               
                                                                    </td>                                                                                                                                                                                              
                                                                    <td title="Cuantos equipos  en buen estado (útiles)" id="BuenEstado_T5E1" class="ejemplo">                                                                                                                                                                                              
                                                                         Cuantos equipos  en buen estado (útiles)                                                                                                                                                                                               
                                                                    </td>                                                                                                                                                                                              
                                                                                                                                                                                                                                                                  
                                                                    <td title="Cuantos equipos  en estado regular (útiles)" id="EstadoRegular_T5E1" class="ejemplo">                                                                                                                                                                                              
                                                                         Cuantos equipos  en estado regular (útiles)                                                                                                                                                                                               
                                                                    </td>                                                                                                                                                                                              
                                                                                                                                                                                                                                                                   
                                                               </tr>                                                                                                                                                                                              
                                                               
                                                               
                                                               <tr class="ejemplo">
                                                                     <td title="Numero de Fila" class="ejemplo">
                                                                                                                        
                                                                 </td>
                                                                    <td title="ProgramaAcadémico" id="ProgramaAcademico_T5E2" class="ejemplo" >
                                                                         Programa Académico  , Programas académicos, servicios o actividades que realiza la dependencia.     
                                                                    </td>
                                                
                                                                    <td title="Espacio" id="Espacio_T5E2" class="ejemplo">
                                                                         Espacio
                                                                    </td>   
                                
                                                                    
                                                                    <td title="Equipo" id="Equipo_T5E2" class="ejemplo">
                                                                        Nombre genérico del equipo
                                                                    </td>
                                                                    
                                                                    <td title=" Especificaciones y Desempeño Operativo"  class="ejemplo">
                                                                                        <textarea
                                                                                                            id="Especificaciones_T5E2"
                                                                                                           name="Especificaciones_T5E2"
                                                                                                           class="input_tabla expandible ejemplo"
                                                                                                           rows="1"
                                                                                                           style="resize:none;"
                                                                                                           aria-label="Especificaciones"
                                                                                                           readonly
                                                                                                           >
                                                                                       </textarea>
                                                                    </td> 
                                                                    
                                                                    <td title="Cuantos equipos en mal estado (obsoletos, a remplazar)" id="MalEstado_T5E2" class="ejemplo">
                                                                         Cuantos equipos en mal estado (obsoletos, a remplazar) 
                                                                    </td>
                                                                    <td title="Cuantos equipos  en buen estado (útiles)" id="BuenEstado_T5E2" class="ejemplo">
                                                                         Cuantos equipos  en buen estado (útiles) 
                                                                    </td>
                                                                    
                                                                    <td title="Cuantos equipos  en estado regular (útiles)" id="EstadoRegular_T5E2" class="ejemplo">
                                                                         Cuantos equipos  en estado regular (útiles) 
                                                                    </td>
                                                                     
                                                               </tr>`;
/*
  tbody6.innerHTML = "";
 
  
*/  
  construirTodosLosEncabezados();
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
    agregarFila5();
  }

/* 
  for (let i = 1; i <= filas5; i++) {
    
  }
*/


  

  Object.keys(data).forEach(name => {
    if (name.includes("__filas")) return;
     if (!name.includes("R")) return; // solo campos de la tabla
     
    const campo = document.querySelector(`[name="${name}"]`);


    if (!campo) return;
    if (campo.type === "file") {
    console.log("Archivo omitido:", name);
    return;
  }


  if (
    data[name] !== null &&
    typeof data[name] === "object"
  ) {
    console.log("Objeto omitido:", name, data[name]);
    return;
  }
  //--------------------------------------------------------------------------------    

    campo.value = data[name];
// }

if (campo.tagName === "TEXTAREA") {
      campo.style.height = "auto";
      campo.style.height = campo.scrollHeight + "px";
    }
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

document.querySelectorAll('[name^="CotizacionAdquisicionG"]').forEach(campo => {
         const url  = campo.dataset.compa;
         const name = campo.dataset.compa2;
         const nombre        =document.getElementById(name);
          
         const nameFile= campo.dataset.compa3;
         const nombreArchivo=document.getElementById(nameFile);
         nombre.innerHTML = `
                   <a href="${data[url]}" target="_blank">
                             ${nombreArchivo.value}
                    </a>
`;     
   

});

document
    .querySelectorAll(
        ".planoFilaInput"
    )
    .forEach(campo => {

        const claveUrl =campo.dataset.compa;
        const idVisual =campo.dataset.compa2;
        const claveNombre =campo.dataset.compa3;
        const contenedorNombre =document.getElementById(idVisual);
        const campoNombre =document.getElementById(claveNombre);
        if (!contenedorNombre ||!campoNombre) {
            return;
        }
        const url =data[claveUrl] || "";

        const nombre =campoNombre.value || "";


        if (!url ||!nombre) {
            return;
        }


        contenedorNombre.innerHTML = `
            <a
                href="${url}"
                target="_blank"
                rel="noopener noreferrer"
            >
                ${nombre}
            </a>
        `;
    });


crearFilaTotalTabla4();
actualizarTotalesTabla4();
restaurarClavesTabla2(data);
actualizarOpcionesEspacios(data);
restaurarColoresRevision(data);
}








//------------------------------------

//  alert("ANtes de cargar Borrador"+folioActual);

/*



document.getElementById("cargarBorrador").addEventListener("click", async () => {
//-------------------------- Borrador con  folio (Backend)   
  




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
      body: JSON.stringify({action: "cargarBorrador", dependencia,tipoDeEquipamento})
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

//alert("despues de cargar Borrador"+folioActual);

//      folioActual = folio;
      edicionActual=data.edicion;
// Restaurar selects encadenados


//-------------------------------  activa selects
// folioValor.value=data.folio;
      setSelectValue("dependencia", data.dependencia);
      Object.keys(data).forEach(name => {
                          if (name.includes("__filas")) return;
                          if(name.includes("url")){
                                        urlCotizacionesActuales[name] = data[name];
                                        //alert("data:"+data[name]);
                                        //alert("urlcot"+urlCotizacionesActuales[name]);
                          };
                          if (name.includes("R")) return; //quitamos los campos de la tabla
                          if(name.includes("secretaria")) return;
                          if(name.includes("direccion")) return; 
                          if(name.includes("nivel")) return; 
                          if(name.includes("dependencia")) return;
//                          if(name.includes("folio")) return; 
                          const campo = document.querySelector(`[name="${name}"]`);
                          if (!campo) return;
                          
    campo.value = data[name];

    if (campo.tagName === "TEXTAREA") {
      campo.style.height = "auto";
      campo.style.height = campo.scrollHeight + "px";
    }
  });

let folioValor = document.getElementById("folioInput");
 folioValor.value=folioActual;


      
      // ⬇️ Ahora sí, restaurar la tabla
      restaurarTabla(data);

document.querySelectorAll(".check-verificacion").forEach(check => {

     const campo = document.querySelector(`[name="${check.dataset.campo}"]`);
    if (!campo) return;

    campo.readOnly = check.value === true || check.value === "true";;
});




//document.getElementById("especificaciones").readOnly =    data.especificacionesRO ?? false;

const ejemplos = json.ejemplos;
    for(let index=1;index<3;index++){
   document.getElementById(`ProgramasE${index}`).textContent=ejemplos[`ProgramasE${index}`];   
   document.getElementById(`UsuariosHAnio1E${index}`).textContent=ejemplos[`UsuariosHAnio1E${index}`];
   document.getElementById(`UsuariosMAnio1E${index}`).textContent=ejemplos[`UsuariosMAnio1E${index}`];
   document.getElementById(`UsuariosHAnio2E${index}`).textContent=ejemplos[`UsuariosHAnio2E${index}`];
   document.getElementById(`UsuariosMAnio2E${index}`).textContent=ejemplos[`UsuariosMAnio2E${index}`];
   document.getElementById(`UsuariosHAnio3E${index}`).textContent=ejemplos[`UsuariosHAnio3E${index}`];
   document.getElementById(`UsuariosMAnio3E${index}`).textContent=ejemplos[`UsuariosMAnio3E${index}`];
   document.getElementById(`UsuariosHAnio4E${index}`).textContent=ejemplos[`UsuariosHAnio4E${index}`];
   document.getElementById(`UsuariosMAnio4E${index}`).textContent=ejemplos[`UsuariosMAnio4E${index}`];
   document.getElementById(`UsuariosHAnio5E${index}`).textContent=ejemplos[`UsuariosHAnio5E${index}`];
   document.getElementById(`UsuariosMAnio5E${index}`).textContent=ejemplos[`UsuariosMAnio5E${index}`];

 document.getElementById(`NumProfE${index}`        ).textContent     =ejemplos[`NumProfE${index}`        ]
 document.getElementById(`UsuariosAHAnio1E${index}`).textContent=ejemplos[`UsuariosAHAnio1E${index}`]
 document.getElementById(`UsuariosAMAnio1E${index}`).textContent=ejemplos[`UsuariosAMAnio1E${index}`]
 document.getElementById(`UsuariosAHAnio2E${index}`).textContent=ejemplos[`UsuariosAHAnio2E${index}`]
 document.getElementById(`UsuariosAMAnio2E${index}`).textContent=ejemplos[`UsuariosAMAnio2E${index}`]
 document.getElementById(`UsuariosAHAnio3E${index}`).textContent=ejemplos[`UsuariosAHAnio3E${index}`]
 document.getElementById(`UsuariosAMAnio3E${index}`).textContent=ejemplos[`UsuariosAMAnio3E${index}`]
 document.getElementById(`UsuariosAHAnio4E${index}`).textContent=ejemplos[`UsuariosAHAnio4E${index}`]
 document.getElementById(`UsuariosAMAnio4E${index}`).textContent=ejemplos[`UsuariosAMAnio4E${index}`]
 document.getElementById(`UsuariosAHAnio5E${index}`).textContent=ejemplos[`UsuariosAHAnio5E${index}`]
 document.getElementById(`UsuariosAMAnio5E${index}`).textContent=ejemplos[`UsuariosAMAnio5E${index}`]

document.getElementById(`Edificio_T2E${index}`).textContent= ejemplos[`Edificio_T2E${index}`];
document.getElementById(`Nivel_T2E${index}`   ).textContent= ejemplos[`Nivel_T2E${index}`   ];
document.getElementById(`Espacio_T2E${index}` ).textContent= ejemplos[`Espacio_T2E${index}` ];
document.getElementById(`Largo_T2E${index}`   ).textContent= ejemplos[`Largo_T2E${index}`   ];
document.getElementById(`Ancho_T2E${index}`   ).textContent= ejemplos[`Ancho_T2E${index}`   ];
document.getElementById(`Alumnos_T2E${index}` ).textContent= ejemplos[`Alumnos_T2E${index}` ];
document.getElementById(`Horas_T2E${index}`   ).textContent= ejemplos[`Horas_T2E${index}`   ];

document.getElementById(`Edificio_T3E${index}`).textContent       = ejemplos[`Edificio_T3E${index}`];
document.getElementById(`MetrosCuadrados_T3E${index}`).textContent= ejemplos[`MetrosCuadrados_T3E${index}`];


document.getElementById(`ProgramaAcademico_T4E${index}`).textContent= ejemplos[`ProgramaAcademico_T4E${index}`];              
document.getElementById(`Espacio_T4E${index}`).textContent= ejemplos[`Espacio_T4E${index}`];         
document.getElementById(`Clave_T4E${index}`).textContent= ejemplos[`Clave_T4E${index}`];       
document.getElementById(`Equipo_T4E${index}`).textContent= ejemplos[`Equipo_T4E${index}`];        
document.getElementById(`Cantidad_T4E${index}`).textContent= ejemplos[`Cantidad_T4E${index}`];         
document.getElementById(`Especificaciones_T4E${index}`).textContent= ejemplos[`Especificaciones_T4E${index}`];         
document.getElementById(`Justificacion_T4E${index}`).textContent= ejemplos[`Justificacion_T4E${index}`];      
document.getElementById(`PrecioUnitario_T4E${index}`).textContent= ejemplos[`PrecioUnitario_T4E${index}`];      
document.getElementById(`NombreArch_T4E${index}`).textContent= ejemplos[`NombreArch_T4E${index}`];     
document.getElementById(`Cotizacion_T4E${index}`).textContent= ejemplos[`Cotizacion_T4E${index}`];       
document.getElementById(`PrecioUnitario2_T4E${index}`).textContent= ejemplos[`PrecioUnitario2_T4E${index}`];
document.getElementById(`NombreArch2_T4E${index}`).textContent= ejemplos[`NombreArch2_T4E${index}`];  
document.getElementById(`Cotizacion2_T4E${index}`).textContent=ejemplos[`Cotizacion2_T4E${index}`];


document.getElementById(`ProgramaAcademico_T5E${index}`).textContent=ejemplos[`ProgramaAcademico_T5E${index}`];
document.getElementById(`Espacio_T5E${index}`).textContent=ejemplos[`Espacio_T5E${index}`]                     ;
document.getElementById(`Equipo_T5E${index}`).textContent=ejemplos[`Equipo_T5E${index}`]                        ;
document.getElementById(`Especificaciones_T5E${index}`).textContent=ejemplos[`Especificaciones_T5E${index}`]  ;
document.getElementById(`MalEstado_T5E${index}`).textContent=ejemplos[`MalEstado_T5E${index}`]               ;
document.getElementById(`BuenEstado_T5E${index}`).textContent=ejemplos[`BuenEstado_T5E${index}`]                ;
document.getElementById(`EstadoRegular_T5E${index}`).textContent=ejemplos[`EstadoRegular_T5E${index}`]            ;




}

      document.querySelectorAll("#tablaBody tr").forEach(fila => {
                           actualizarObligatoriedadFila(fila);
      });
      document.querySelectorAll("#tablaBody1_1 tr").forEach(fila => {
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
//}, 0);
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
      setSelectValue("dependencia", data.dependencia);

      Object.keys(data).forEach(name => {
                          if (name.includes("__filas")) return;
                          if(name.includes("url")){
                                        urlCotizacionesActuales[name] = data[name];
                                        //alert("data:"+data[name]);
                                        //alert("urlcot"+urlCotizacionesActuales[name]);
                          };
                          if (name.includes("R")) return; //quitamos los campos de la tabla
                          if(name.includes("secretaria")) return;
                          if(name.includes("direccion")) return; 
                          if(name.includes("nivel")) return; 
                          if(name.includes("dependencia")) return; 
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

     const campo = document.querySelector(`[name="${check.dataset.campo}"]`);
    if (!campo) return;

    campo.readOnly = check.value === true || check.value === "true";;
});











const ejemplos = json.ejemplos;
for(let index=1;index<3;index++){
   document.getElementById(`ProgramasE${index}`).textContent=ejemplos[`ProgramasE${index}`];   
   document.getElementById(`UsuariosHAnio1E${index}`).textContent=ejemplos[`UsuariosHAnio1E${index}`];
   document.getElementById(`UsuariosMAnio1E${index}`).textContent=ejemplos[`UsuariosMAnio1E${index}`];
   document.getElementById(`UsuariosHAnio2E${index}`).textContent=ejemplos[`UsuariosHAnio2E${index}`];
   document.getElementById(`UsuariosMAnio2E${index}`).textContent=ejemplos[`UsuariosMAnio2E${index}`];
   document.getElementById(`UsuariosHAnio3E${index}`).textContent=ejemplos[`UsuariosHAnio3E${index}`];
   document.getElementById(`UsuariosMAnio3E${index}`).textContent=ejemplos[`UsuariosMAnio3E${index}`];
   document.getElementById(`UsuariosHAnio4E${index}`).textContent=ejemplos[`UsuariosHAnio4E${index}`];
   document.getElementById(`UsuariosMAnio4E${index}`).textContent=ejemplos[`UsuariosMAnio4E${index}`];
   document.getElementById(`UsuariosHAnio5E${index}`).textContent=ejemplos[`UsuariosHAnio5E${index}`];
   document.getElementById(`UsuariosMAnio5E${index}`).textContent=ejemplos[`UsuariosMAnio5E${index}`];

 document.getElementById(`NumProfE${index}`        ).textContent     =ejemplos[`NumProfE${index}`        ]
 document.getElementById(`UsuariosAHAnio1E${index}`).textContent=ejemplos[`UsuariosAHAnio1E${index}`]
 document.getElementById(`UsuariosAMAnio1E${index}`).textContent=ejemplos[`UsuariosAMAnio1E${index}`]
 document.getElementById(`UsuariosAHAnio2E${index}`).textContent=ejemplos[`UsuariosAHAnio2E${index}`]
 document.getElementById(`UsuariosAMAnio2E${index}`).textContent=ejemplos[`UsuariosAMAnio2E${index}`]
 document.getElementById(`UsuariosAHAnio3E${index}`).textContent=ejemplos[`UsuariosAHAnio3E${index}`]
 document.getElementById(`UsuariosAMAnio3E${index}`).textContent=ejemplos[`UsuariosAMAnio3E${index}`]
 document.getElementById(`UsuariosAHAnio4E${index}`).textContent=ejemplos[`UsuariosAHAnio4E${index}`]
 document.getElementById(`UsuariosAMAnio4E${index}`).textContent=ejemplos[`UsuariosAMAnio4E${index}`]
 document.getElementById(`UsuariosAHAnio5E${index}`).textContent=ejemplos[`UsuariosAHAnio5E${index}`]
 document.getElementById(`UsuariosAMAnio5E${index}`).textContent=ejemplos[`UsuariosAMAnio5E${index}`]

document.getElementById(`Edificio_T2E${index}`).textContent= ejemplos[`Edificio_T2E${index}`];
document.getElementById(`Nivel_T2E${index}`   ).textContent= ejemplos[`Nivel_T2E${index}`   ];
document.getElementById(`Espacio_T2E${index}` ).textContent= ejemplos[`Espacio_T2E${index}` ];
document.getElementById(`Largo_T2E${index}`   ).textContent= ejemplos[`Largo_T2E${index}`   ];
document.getElementById(`Ancho_T2E${index}`   ).textContent= ejemplos[`Ancho_T2E${index}`   ];
document.getElementById(`Alumnos_T2E${index}` ).textContent= ejemplos[`Alumnos_T2E${index}` ];
document.getElementById(`Horas_T2E${index}`   ).textContent= ejemplos[`Horas_T2E${index}`   ];

document.getElementById(`Edificio_T3E${index}`).textContent       = ejemplos[`Edificio_T3E${index}`];
document.getElementById(`MetrosCuadrados_T3E${index}`).textContent= ejemplos[`MetrosCuadrados_T3E${index}`];


document.getElementById(`ProgramaAcademico_T4E${index}`).textContent= ejemplos[`ProgramaAcademico_T4E${index}`];              
document.getElementById(`Espacio_T4E${index}`).textContent= ejemplos[`Espacio_T4E${index}`];         
document.getElementById(`Clave_T4E${index}`).textContent= ejemplos[`Clave_T4E${index}`];       
document.getElementById(`Equipo_T4E${index}`).textContent= ejemplos[`Equipo_T4E${index}`];        
document.getElementById(`Cantidad_T4E${index}`).textContent= ejemplos[`Cantidad_T4E${index}`];         
document.getElementById(`Especificaciones_T4E${index}`).textContent= ejemplos[`Especificaciones_T4E${index}`];         
document.getElementById(`Justificacion_T4E${index}`).textContent= ejemplos[`Justificacion_T4E${index}`];      
document.getElementById(`PrecioUnitario_T4E${index}`).textContent= ejemplos[`PrecioUnitario_T4E${index}`];      
document.getElementById(`NombreArch_T4E${index}`).textContent= ejemplos[`NombreArch_T4E${index}`];     
document.getElementById(`Cotizacion_T4E${index}`).textContent= ejemplos[`Cotizacion_T4E${index}`];       
document.getElementById(`PrecioUnitario2_T4E${index}`).textContent= ejemplos[`PrecioUnitario2_T4E${index}`];
document.getElementById(`NombreArch2_T4E${index}`).textContent= ejemplos[`NombreArch2_T4E${index}`];  
document.getElementById(`Cotizacion2_T4E${index}`).textContent=ejemplos[`Cotizacion2_T4E${index}`];


document.getElementById(`ProgramaAcademico_T5E${index}`).textContent=ejemplos[`ProgramaAcademico_T5E${index}`];
document.getElementById(`Espacio_T5E${index}`).textContent=ejemplos[`Espacio_T5E${index}`]                     ;
document.getElementById(`Equipo_T5E${index}`).textContent=ejemplos[`Equipo_T5E${index}`]                        ;
document.getElementById(`Especificaciones_T5E${index}`).textContent=ejemplos[`Especificaciones_T5E${index}`]  ;
document.getElementById(`MalEstado_T5E${index}`).textContent=ejemplos[`MalEstado_T5E${index}`]               ;
document.getElementById(`BuenEstado_T5E${index}`).textContent=ejemplos[`BuenEstado_T5E${index}`]                ;
document.getElementById(`EstadoRegular_T5E${index}`).textContent=ejemplos[`EstadoRegular_T5E${index}`]            ;

}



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
//}, 0);
  alert("📂 Respuesta cargada correctamente");
} catch (e) {
    alert("⚠️ Error de conexión al cargar la respuesta");
}
  
});






*/





//Guardado de Datos    
  
 const form = document.getElementById("miFormulario");
 const aviso = document.getElementById("aviso");   



document.getElementById("Enviar").addEventListener("click", async () => {
   
//document.getElementById("Enviar").addEventListener("submit", function(e){
                //e.preventDefault();
                //if (!this.checkValidity()) {
                //    this.reportValidity(); // muestra mensajes
                //    return;  
               // }
                 const confirmar = confirm("Aviso: Al enviar el Formato de Detección de Necesidades (FDN), no podrás realizar modificaciones ni enviar información adicional hasta que la DPO emita sus observaciones.\n"+
                    "Por ello, verifica cuidadosamente que toda la información esté completa y correcta antes de confirmar el envío del FDN.");

                if (!confirmar) {
                  // ❌ Usuario canceló
                  return;
                }
       //**
mostrarEstadoCarga("Enviando solicitud, gracias por la espera");       



//const formData = new FormData(this);

const formData = new FormData(form);

  const data = {};

const selectsTexto = [
/*                      "secretaria",
                      "direccion",
                      "nivel",
                      */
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
    

    if (
          key.includes("CotizacionAdquisicion") ||
          key.startsWith("Planos_T3R")
    ) {


/*
     if(key.includes("CotizacionAdquisicion")){

     */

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
 




    if((data[key]!="")&&(key.includes("CotizacionAdquisicionG1"))){
            ExistenciaDeCotizaciones=true;
       //    alert(data[key].nombre);     
    }
    if((data[key]!="")&&(key.includes("CotizacionAdquisicionG2"))){
            ExistenciaDeCotizacionesA2=true;
         //     alert(data[key].nombre);     
    }
    if((data[key]!="")&&(key.includes("CotizacionAdquisicion_T4R"))){
            ExistenciaDeCotizaciones_T4=true;
           //     alert(data[key].nombre);     
    }
    if((data[key]!="")&&(key.includes("CotizacionAdquisicion2_T4R"))){
            ExistenciaDeCotizacionesA2_T4=true;
           //      alert(data[key].nombre);     
    }

}



/*
    const archivosPlanos = formData.getAll("Planos_T3"); 
    data.planos = [];

    for (const archivo of archivosPlanos) {

        if (archivo.size === 0) continue;

             const base64 = await new Promise(resolve => {
             const reader = new FileReader();
             reader.onload = () => resolve(reader.result);
             reader.readAsDataURL(archivo);
        });

        data.planos.push({
        nombre: archivo.name,
         tipo: archivo.type,
        contenido: base64
       });
   }

*/




data.dependenciaT = document.getElementById("dependencia").options[
    document.getElementById("dependencia").selectedIndex
].text;



Object.keys(urlCotizacionesActuales).forEach(name => {
             data[name] = urlCotizacionesActuales[name];
/*             alert("data.envio:"+data.numeroEnvio);
             alert("url de cotizaciones:"+urlCotizacionesActuales[name]);
             alert("data: "+data[name]);
  */     
  });
//alert("Despues ");





  //-------------------------------------------------------------------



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



//  data.__filas1 = document.querySelectorAll("#tablaBody tr").length;
//  data.__filas2 = document.querySelectorAll("#tablaBody2 tr").length;
//  data.__filas3 = document.querySelectorAll("#tablaBody3 tr").length;
//  data.__filasC = document.querySelectorAll("#tablaCotizaciones tr").length;
//  data.__filas4 = document.querySelectorAll("#tablaBody4 tr").length;
//  data.__filas5 = document.querySelectorAll("#tablaBody5 tr").length;

  /*
  data.__filas6 = document.querySelectorAll("#tablaBody6 tr").length;
  */
  if(folioActual==null){
      folioActual = generarFolio();
  }
  data.__folio = folioActual;
  data.__envioDependencia = true;
  data.edicion=edicionActual;
  data.numeroEnvio=numerodeEnvio+1;
  data.existenciaCotizaciones=ExistenciaDeCotizaciones;
  data.existenciaCotizaciones_T4=ExistenciaDeCotizaciones_T4;
  data.existenciaCotizaciones2=ExistenciaDeCotizacionesA2;
  data.existenciaCotizaciones2_T4=ExistenciaDeCotizacionesA2_T4;

/*  
alert("data.existenciaCotizaciones: "+data.existenciaCotizaciones);
alert("data.existenciaCotizaciones_T4: "+data.existenciaCotizaciones_T4);
alert("data.existenciaCotizaciones2: "+data.existenciaCotizaciones2);
alert("data.existenciaCotizaciones2_T4: "+data.existenciaCotizaciones2_T4);
*/



formData.append(
    "payload",
    JSON.stringify({
        action: "EnviarFormulario",
        data
    })
);  

try {

/*
    const res = await fetch(direccionEnlace, {
        method: "POST",
        body: formData
    });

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
       folioCargado = false; 
       terminarEstadoCarga("Enviando solicitud");
       if(numerodeEnvio==1){
        alert(`✅ Registro de solicitud correctamente Enviada del formato de detección correctamente capturado. Tu folio es: ${folioActual}`);

        }else{
          alert(`✅ Tus correcciones han sido correctamente actualizadas. Tu folio es: ${folioActual}`);

        } 
      
       

        aviso.textContent = "✅ Tu respuesta fue enviada correctamente";
        aviso.style.color = "green";
            
        form.reset();
        let formularioVisible=document.getElementById("tablasFrame");

        formularioVisible.classList.add("paso");
    } else {
        terminarEstadoCarga("Cargando solicitud por folio");
        alert("⚠️ Error al enviar los datos: " + json.message);

    }

} catch (e) {
    terminarEstadoCarga("Cargando solicitud por folio");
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
const foliosNuevos = new Map(
    JSON.parse(config.foliosNuevos || "[]")
);

for (const objeto of foliosNuevos.values()) {

    mapaFolios.set(objeto.folio, {
        dependencia: objeto.dependencia,
        tipoDeBien: objeto.tipoDeBien
    });

}

const opciones = [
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

let encabezados=config.encabezados;
/*
let ejemplos=config.ejemplos;
    for(let index=1;index<3;index++){
   document.getElementById(`ProgramasE${index}`).textContent=ejemplos[`ProgramasE${index}`];   
   document.getElementById(`UsuariosHAnio1E${index}`).textContent=ejemplos[`UsuariosHAnio1E${index}`];
   document.getElementById(`UsuariosMAnio1E${index}`).textContent=ejemplos[`UsuariosMAnio1E${index}`];
   document.getElementById(`UsuariosHAnio2E${index}`).textContent=ejemplos[`UsuariosHAnio2E${index}`];
   document.getElementById(`UsuariosMAnio2E${index}`).textContent=ejemplos[`UsuariosMAnio2E${index}`];
   document.getElementById(`UsuariosHAnio3E${index}`).textContent=ejemplos[`UsuariosHAnio3E${index}`];
   document.getElementById(`UsuariosMAnio3E${index}`).textContent=ejemplos[`UsuariosMAnio3E${index}`];
   document.getElementById(`UsuariosHAnio4E${index}`).textContent=ejemplos[`UsuariosHAnio4E${index}`];
   document.getElementById(`UsuariosMAnio4E${index}`).textContent=ejemplos[`UsuariosMAnio4E${index}`];
   document.getElementById(`UsuariosHAnio5E${index}`).textContent=ejemplos[`UsuariosHAnio5E${index}`];
   document.getElementById(`UsuariosMAnio5E${index}`).textContent=ejemplos[`UsuariosMAnio5E${index}`];

 document.getElementById(`NumProfE${index}`        ).textContent     =ejemplos[`NumProfE${index}`        ]
 document.getElementById(`UsuariosAHAnio1E${index}`).textContent=ejemplos[`UsuariosAHAnio1E${index}`]
 document.getElementById(`UsuariosAMAnio1E${index}`).textContent=ejemplos[`UsuariosAMAnio1E${index}`]
 document.getElementById(`UsuariosAHAnio2E${index}`).textContent=ejemplos[`UsuariosAHAnio2E${index}`]
 document.getElementById(`UsuariosAMAnio2E${index}`).textContent=ejemplos[`UsuariosAMAnio2E${index}`]
 document.getElementById(`UsuariosAHAnio3E${index}`).textContent=ejemplos[`UsuariosAHAnio3E${index}`]
 document.getElementById(`UsuariosAMAnio3E${index}`).textContent=ejemplos[`UsuariosAMAnio3E${index}`]
 document.getElementById(`UsuariosAHAnio4E${index}`).textContent=ejemplos[`UsuariosAHAnio4E${index}`]
 document.getElementById(`UsuariosAMAnio4E${index}`).textContent=ejemplos[`UsuariosAMAnio4E${index}`]
 document.getElementById(`UsuariosAHAnio5E${index}`).textContent=ejemplos[`UsuariosAHAnio5E${index}`]
 document.getElementById(`UsuariosAMAnio5E${index}`).textContent=ejemplos[`UsuariosAMAnio5E${index}`]

document.getElementById(`Edificio_T2E${index}`).textContent= ejemplos[`Edificio_T2E${index}`];
document.getElementById(`Nivel_T2E${index}`   ).textContent= ejemplos[`Nivel_T2E${index}`   ];
document.getElementById(`Espacio_T2E${index}` ).textContent= ejemplos[`Espacio_T2E${index}` ];
document.getElementById(`Largo_T2E${index}`   ).textContent= ejemplos[`Largo_T2E${index}`   ];
document.getElementById(`Ancho_T2E${index}`   ).textContent= ejemplos[`Ancho_T2E${index}`   ];
document.getElementById(`Alumnos_T2E${index}` ).textContent= ejemplos[`Alumnos_T2E${index}` ];
document.getElementById(`Horas_T2E${index}`   ).textContent= ejemplos[`Horas_T2E${index}`   ];

document.getElementById(`Edificio_T3E${index}`).textContent       = ejemplos[`Edificio_T3E${index}`];
document.getElementById(`MetrosCuadrados_T3E${index}`).textContent= ejemplos[`MetrosCuadrados_T3E${index}`];


document.getElementById(`ProgramaAcademico_T4E${index}`).textContent= ejemplos[`ProgramaAcademico_T4E${index}`];              
document.getElementById(`Espacio_T4E${index}`).textContent= ejemplos[`Espacio_T4E${index}`];         
document.getElementById(`Clave_T4E${index}`).textContent= ejemplos[`Clave_T4E${index}`];       
document.getElementById(`Equipo_T4E${index}`).textContent= ejemplos[`Equipo_T4E${index}`];        
document.getElementById(`Cantidad_T4E${index}`).textContent= ejemplos[`Cantidad_T4E${index}`];         
document.getElementById(`Especificaciones_T4E${index}`).textContent= ejemplos[`Especificaciones_T4E${index}`];         
document.getElementById(`Justificacion_T4E${index}`).textContent= ejemplos[`Justificacion_T4E${index}`];      
document.getElementById(`PrecioUnitario_T4E${index}`).textContent= ejemplos[`PrecioUnitario_T4E${index}`];      
document.getElementById(`NombreArch_T4E${index}`).textContent= ejemplos[`NombreArch_T4E${index}`];     
document.getElementById(`Cotizacion_T4E${index}`).textContent= ejemplos[`Cotizacion_T4E${index}`];       
document.getElementById(`PrecioUnitario2_T4E${index}`).textContent= ejemplos[`PrecioUnitario2_T4E${index}`];
document.getElementById(`NombreArch2_T4E${index}`).textContent= ejemplos[`NombreArch2_T4E${index}`];  
document.getElementById(`Cotizacion2_T4E${index}`).textContent=ejemplos[`Cotizacion2_T4E${index}`];


document.getElementById(`ProgramaAcademico_T5E${index}`).textContent=ejemplos[`ProgramaAcademico_T5E${index}`];
document.getElementById(`Espacio_T5E${index}`).textContent=ejemplos[`Espacio_T5E${index}`]                     ;
document.getElementById(`Equipo_T5E${index}`).textContent=ejemplos[`Equipo_T5E${index}`]                        ;
document.getElementById(`Especificaciones_T5E${index}`).textContent=ejemplos[`Especificaciones_T5E${index}`]  ;
document.getElementById(`MalEstado_T5E${index}`).textContent=ejemplos[`MalEstado_T5E${index}`]               ;
document.getElementById(`BuenEstado_T5E${index}`).textContent=ejemplos[`BuenEstado_T5E${index}`]                ;
document.getElementById(`EstadoRegular_T5E${index}`).textContent=ejemplos[`EstadoRegular_T5E${index}`]            ;




}    
*/                             
                             
                             
                             
                             
                             
                             
                             
                             


    document.getElementById("UsuariosHAnio1").value = encabezados.encabezado1;
    document.getElementById("UsuariosMAnio1").value = encabezados.encabezado2;
    document.getElementById("UsuariosHAnio2").value = encabezados.encabezado3;
    document.getElementById("UsuariosMAnio2").value = encabezados.encabezado4;
    document.getElementById("UsuariosHAnio3").value = encabezados.encabezado5;
    document.getElementById("UsuariosMAnio3").value = encabezados.encabezado6;
    document.getElementById("UsuariosHAnio1Obs").value = encabezados.encabezado1;
    document.getElementById("UsuariosMAnio1Obs").value = encabezados.encabezado2;
    document.getElementById("UsuariosHAnio2Obs").value = encabezados.encabezado3;
    document.getElementById("UsuariosMAnio2Obs").value = encabezados.encabezado4;
    document.getElementById("UsuariosHAnio3Obs").value = encabezados.encabezado5;
    document.getElementById("UsuariosMAnio3Obs").value = encabezados.encabezado6;
    


    document.getElementById("UsuariosHAnio4").value = encabezados.encabezado13;
    document.getElementById("UsuariosMAnio4").value = encabezados.encabezado14;
    document.getElementById("UsuariosHAnio5").value = encabezados.encabezado15;
    document.getElementById("UsuariosMAnio5").value = encabezados.encabezado16;
    
    document.getElementById("UsuariosHAnio4Obs").value = encabezados.encabezado13;
    document.getElementById("UsuariosMAnio4Obs").value = encabezados.encabezado14;
    document.getElementById("UsuariosHAnio5Obs").value = encabezados.encabezado15;
    document.getElementById("UsuariosMAnio5Obs").value = encabezados.encabezado16;
    

    document.getElementById("UsuariosAHAnio1").value = encabezados.encabezado7;
    document.getElementById("UsuariosAMAnio1").value = encabezados.encabezado8;
    document.getElementById("UsuariosAHAnio2").value = encabezados.encabezado9;
    document.getElementById("UsuariosAMAnio2").value = encabezados.encabezado10;
    document.getElementById("UsuariosAHAnio3").value = encabezados.encabezado11;
    document.getElementById("UsuariosAMAnio3").value = encabezados.encabezado12,
    
    document.getElementById("UsuariosAHAnio1Obs").value = encabezados.encabezado7;
    document.getElementById("UsuariosAMAnio1Obs").value = encabezados.encabezado8;
    document.getElementById("UsuariosAHAnio2Obs").value = encabezados.encabezado9;
    document.getElementById("UsuariosAMAnio2Obs").value = encabezados.encabezado10;
    document.getElementById("UsuariosAHAnio3Obs").value = encabezados.encabezado11;
    document.getElementById("UsuariosAMAnio3Obs").value = encabezados.encabezado12;


    document.getElementById("UsuariosAHAnio4").value = encabezados.encabezado17;
    document.getElementById("UsuariosAMAnio4").value = encabezados.encabezado18;
    document.getElementById("UsuariosAHAnio5").value = encabezados.encabezado19;
    document.getElementById("UsuariosAMAnio5").value = encabezados.encabezado20;
    
    document.getElementById("UsuariosAHAnio4Obs").value = encabezados.encabezado17;
    document.getElementById("UsuariosAMAnio4Obs").value = encabezados.encabezado18;
    document.getElementById("UsuariosAHAnio5Obs").value = encabezados.encabezado19;
    document.getElementById("UsuariosAMAnio5Obs").value = encabezados.encabezado20;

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




















function dividirData(data, partes = 20) {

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


document.addEventListener("click", function (event) {

    const boton = event.target.closest(".borrar-fila");
    if (!boton) return;

    const fila = boton.closest("tr");
    if (!fila) return;

    // Obtener tbody ANTES de borrar
    const tbody = fila.closest("tbody");
    
    if (!tbody) return;

    // Prueba del name
    const campo = fila.querySelector("[name]");

    //  if (campo) {
    //    alert("Nombre antes de borrar: " + campo.name);
    //  }
     let indiceTabla4 = -1;

    if (tbody.id === "tablaBody4") {

        const filasTabla4 = [
            ...tbody.querySelectorAll(
                "tr:not(#filaTotalTabla4)"
            )
        ];

        indiceTabla4 =
            filasTabla4.indexOf(fila);
    }


    // Ahora sí borrar
    fila.remove();

     if (
        tbody.id === "tablaBody4" &&
        indiceTabla4 !== -1
    ) {

        const filasTabla5 =
            document.querySelectorAll(
                "#tablaBody5 tr"
            );


        const filaTabla5 =
            filasTabla5[indiceTabla4];


        if (filaTabla5) {

            filaTabla5.remove();

            renumerarFilas(
                document.getElementById(
                    "tablaBody5"
                )
            );
        }
    }


    renumerarFilas(tbody);
    if(tbody.name=== "tablaBody4"){
            fila
    }
});

function actualizarNumeroReferencia(valor, nuevoNumero) {

    if (!valor) return valor;

    return valor
        .replace(
            /R\d+/,
            `R${nuevoNumero}`
        )
        .replace(
            /_TC\d+/,
            `_TC${nuevoNumero}`
        );
}



function renumerarFilas(tbody) {

    const filas = tbody.querySelectorAll("tr");

    let nuevoNumero = 1;

    filas.forEach(fila => {

        // Si es fila de ejemplo, NO cuenta
        if (fila.querySelector(".ejemplo")) {
            return;
        }

        // Si es la fila TOTAL, tampoco cuenta
        if (fila.id === "filaTotalTabla4") {
            return;
        }

        const celdaNumero = fila.cells[0];

        if (celdaNumero) {
            celdaNumero.textContent = nuevoNumero;
        }
/*
        fila.querySelectorAll("[name], [id]").forEach(elemento => {

            if (elemento.classList.contains("ejemplo")) return;

            if (elemento.name) {
                elemento.name = elemento.name.replace(
                    /R\d+/,
                    `R${nuevoNumero}`
                );
            }

            if (elemento.id) {
                elemento.id = elemento.id.replace(
                    /R\d+/,
                    `R${nuevoNumero}`
                );
            }
        });
*/
fila
    .querySelectorAll("[name], [id]")
    .forEach(elemento => {

        if (
            elemento.classList.contains("ejemplo")
        ) return;


        if (elemento.name) {

            elemento.name =
                actualizarNumeroReferencia(
                    elemento.name,
                    nuevoNumero
                );
        }


        if (elemento.id) {

            elemento.id =
                actualizarNumeroReferencia(
                    elemento.id,
                    nuevoNumero
                );
        }
   });



   const referenciasData = [
    "campo",
    "precio",
    "cant",
    "select",
    "compa",
    "compa2",
    "compa3",
    "menu",
    "input",
    "seleccion",
    "relleno"
];


referenciasData.forEach(clave => {

    fila
        .querySelectorAll(
            `[data-${clave}]`
        )
        .forEach(elemento => {

            elemento.dataset[clave] =
                actualizarNumeroReferencia(
                    elemento.dataset[clave],
                    nuevoNumero
                );
        });
});










/*
fila.querySelectorAll("[data-campo]").forEach(elemento => {
            elemento.dataset.campo =
                elemento.dataset.campo.replace(
                    /R\d+/,
                    `R${nuevoNumero}`
                );
        });

        fila.querySelectorAll("[data-precio]").forEach(elemento => {
            elemento.dataset.precio =
                elemento.dataset.precio.replace(
                    /R\d+/,
                    `R${nuevoNumero}`
                );
        });

        fila.querySelectorAll("[data-cant]").forEach(elemento => {
            elemento.dataset.cant =
                elemento.dataset.cant.replace(
                    /R\d+/,
                    `R${nuevoNumero}`
                );
        });*/

        // SOLO aumenta si fue una fila real
        nuevoNumero++;
    });
}





/*
document.addEventListener("click", function (e) {

    
const boton = e.target.closest(".abrir-observaciones");


    if (!boton) return;


    const Obs=document.querySelector(

                             `[name="${boton.dataset.observacion}"]`
              
);


    const Duda = document.querySelector(

                             `[name="${boton.dataset.duda}"]`
    
                          );


    if (!Obs || !Duda) return;


    // Aquí haces lo que ya tienes para abrirlos


    Obs.contenedorOriginal = Obs.parentElement;
    Obs.siguienteOriginal = Obs.nextSibling;

    Duda.contenedorOriginal = Duda.parentElement;
    Duda.siguienteOriginal = Duda.nextSibling;
    // Sacarlos del contenedor oculto
    document.body.appendChild(Obs);
    document.body.appendChild(Duda);

    // Mostrar
    Obs.classList.remove("paso");
    Duda.classList.remove("paso");

    Obs.classList.add("campo-ampliadoO");
    Duda.classList.add("campo-ampliadoD");

   // Uno al lado del otro
    Obs.style.left = "10vw";
    Duda.style.left = "52vw";

    Obs.style.top = "25vh";
    Duda.style.top = "25vh";

    // Leyendas
    crearLeyenda(Obs);
    crearLeyenda(Duda);

});

*/


/*

document.addEventListener("click", function (e) {

    // Buscar Duda y Observación actualmente ampliadas
    const Duda = document.querySelector(".campo-ampliadoD");
    const Obs  = document.querySelector(".campo-ampliadoO");
    const info  = document.querySelector(".campo-ampliadoI");
    const boton = e.target.closest(".abrir-observaciones");

    // Si no hay ninguna abierta, no hacer nada
    if (!Duda && !Obs && !info) return;

    // Si el click fue dentro de Duda o de Observación,
    // no cerrar nada
    if (
        (Duda && Duda.contains(e.target)) ||
        (Obs && Obs.contains(e.target)) || (boton && boton.contains(e.target)|| (info && info.contains(e.target))) 
    ) {
        return;
    }

    // Cerrar Observación
    if (Obs) {
        Obs.classList.remove("campo-ampliadoO");
     Obs.classList.add("paso");

        Obs.style.left = "";
        Obs.style.top = "";
      
        Obs.contenedorOriginal.insertBefore(
        Obs,
        Obs.siguienteOriginal
    );
    }

    

    // Cerrar Duda
    if (Duda) {
        Duda.classList.remove("campo-ampliadoD");
         Duda.classList.add("paso");

        Duda.style.left = "";
        Duda.style.top = "";
        
         Duda.contenedorOriginal.insertBefore(
        Duda,
        Duda.siguienteOriginal
    );
    }


        

    // Cerrar Duda
    if (info) {
        info.classList.add("paso");
        info.classList.remove("campo-ampliadoI");
        info.classList.add("ventanaFormulario");

        info.style.left = "";
        info.style.top = "";
    }






    // Borrar leyendas
    document.querySelectorAll(".leyenda-textarea")
        .forEach(leyenda => {
            leyenda.remove();
        });

});

*/


function crearLeyenda(campo) {
    
    
    let campo1;
     
        if(campo.classList.contains("informacion")){
            campo1=document.getElementById(campo.dataset.info);    
        }else{
            campo1=campo;
        }

    let leyenda    
    if(campo.classList.contains("informacion")){
            leyenda = document.querySelector(
        `.leyenda-textarea[data-campo="${campo1.id}"]`
    );
    }else{
            leyenda = document.querySelector(
        `.leyenda-textarea[data-campo="${campo1.name}"]`
    );
        }
        

    if (!leyenda) {

        leyenda = document.createElement("div");
        leyenda.className = "leyenda-textarea";
        leyenda.dataset.campo = campo1.name;
        
        

        leyenda.textContent =
            campo.getAttribute("aria-label") || "Campo";
        
            
        document.body.appendChild(leyenda);

        const rect = campo1.getBoundingClientRect();

        leyenda.style.left =
                           (rect.left + window.scrollX) + "px";

        leyenda.style.top =
            (rect.top + window.scrollY - 32) + "px";



        /*
        leyenda.style.left = rect.left + "px";
        leyenda.style.top = (rect.top - 32) + "px";
*/

    

        }
}


      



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

function abrirInformacion(boton) {

    const recuadro =
        document.getElementById(
            boton.dataset.info
        );

    if (!recuadro) return;


    // Si ya había una ventana de información abierta,
    // la cerramos primero
    cerrarInformacion();


    // Guardamos exactamente dónde estaba el textarea
    recuadro.infoOriginal = {

        padre: recuadro.parentElement,

        siguiente: recuadro.nextSibling,

        teniaPaso:
            recuadro.classList.contains("paso"),

        teniaVentana:
            recuadro.classList.contains(
                "ventanaFormulario"
            )

    };


    // Crear fieldset temporal
    const fieldset =
        document.createElement("fieldset");

    fieldset.classList.add(
        "fieldset-informacion"
    );


    // Crear legend
    const legend =
        document.createElement("legend");


    // IMPORTANTE:
    // el nombre viene del BOTÓN
    legend.textContent =
        boton.getAttribute("aria-label")
        || "Información";


    fieldset.appendChild(legend);


    // Mostrar el textarea
    recuadro.classList.remove(
        "paso",
        "ventanaFormulario",
        "campo-ampliadoI"
    );


    recuadro.classList.add(
        "contenido-informacion"
    );


    // Meter contenido en el nuevo fieldset
    fieldset.appendChild(recuadro);


    // Mostrar fieldset
    document.body.appendChild(fieldset);
}

function cerrarInformacion() {

    const fieldset =
        document.querySelector(
            ".fieldset-informacion"
        );

    if (!fieldset) return;


    const recuadro =
        fieldset.querySelector(
            ".contenido-informacion"
        );


    if (!recuadro) {

        fieldset.remove();

        return;
    }


    const original =
        recuadro.infoOriginal;


    recuadro.classList.remove(
        "contenido-informacion"
    );


    if (original) {

        // Restaurar las clases originales
        if (original.teniaPaso) {

            recuadro.classList.add("paso");

        } else {

            recuadro.classList.remove("paso");

        }


        if (original.teniaVentana) {

            recuadro.classList.add(
                "ventanaFormulario"
            );

        } else {

            recuadro.classList.remove(
                "ventanaFormulario"
            );

        }


        // Regresarlo exactamente al lugar donde estaba
        if (
            original.siguiente &&
            original.siguiente.parentNode ===
                original.padre
        ) {

            original.padre.insertBefore(
                recuadro,
                original.siguiente
            );

        } else {

            original.padre.appendChild(
                recuadro
            );

        }


        delete recuadro.infoOriginal;
    }


    fieldset.remove();
}


document.addEventListener(
    "click",
    function (e) {

        const boton =
            e.target.closest(".informacion");

        if (!boton) return;


        abrirInformacion(boton);

    }
);

document.addEventListener(
    "click",
    function (e) {

        // Si fue el botón ℹ️,
        // no cerrar
        if (
            e.target.closest(".informacion")
        ) {
            return;
        }


        // Si el click fue dentro del fieldset,
        // tampoco cerrar
        if (
            e.target.closest(
                ".fieldset-informacion"
            )
        ) {
            return;
        }


        cerrarInformacion();

    }
);


        

