// =========================
// VALIDAR SESIÓN
// =========================

const token = localStorage.getItem("token");

if (!token) {

    window.location.href = "login.html";
}

// =========================
// ELEMENTOS DEL DOM
// =========================

const formulario =
    document.getElementById("itemForm");

const listaItems =
    document.getElementById("listaItems");

const btnCerrarSesion =
    document.getElementById(
        "btnCerrarSesion"
    );

// =========================
// OBTENER ITEMS
// =========================

const cargarItems = async () => {

    try {

        const respuesta =
            await fetch(
                "/api/items"
            );

        const items =
            await respuesta.json();

        listaItems.innerHTML = "";

        if (items.length === 0) {

            listaItems.innerHTML = `
                <div class="item-card">
                    <h3>
                        Sin registros
                    </h3>

                    <p>
                        No existen datos almacenados.
                    </p>
                </div>
            `;

            return;
        }

        items.forEach(item => {

            listaItems.innerHTML += `
                <div class="item-card">

                    <div class="item-badge">
                        Registro MongoDB
                    </div>

                    <h3>
                        ${item.nombre}
                    </h3>

                    <p>
                        ${item.descripcion}
                    </p>

                    <button
                        onclick="eliminarItem('${item._id}')">

                        Eliminar

                    </button>

                </div>
            `;
        });

    } catch (error) {

        console.error(
            "Error al cargar registros:",
            error
        );
    }
};

// =========================
// CREAR ITEM
// =========================

formulario.addEventListener(
    "submit",
    async (evento) => {

        evento.preventDefault();

        const nombre =
            document.getElementById(
                "nombre"
            ).value.trim();

        const descripcion =
            document.getElementById(
                "descripcion"
            ).value.trim();

        if (
            nombre === "" ||
            descripcion === ""
        ) {

            alert(
                "Todos los campos son obligatorios."
            );

            return;
        }

        try {

            const respuesta =
                await fetch(
                    "/api/items",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",

                            "Authorization":
                                token
                        },

                        body: JSON.stringify({
                            nombre,
                            descripcion
                        })
                    }
                );

            const datos =
                await respuesta.json();

            if (respuesta.ok) {

                formulario.reset();

                cargarItems();

            } else {

                alert(
                    datos.mensaje
                );
            }

        } catch (error) {

            console.error(
                "Error al guardar:",
                error
            );
        }
    }
);

// =========================
// ELIMINAR ITEM
// =========================

window.eliminarItem =
    async (id) => {

        const confirmar =
            confirm(
                "¿Desea eliminar este registro?"
            );

        if (!confirmar) {

            return;
        }

        try {

            const respuesta =
                await fetch(
                    `/api/items/${id}`,
                    {
                        method: "DELETE",

                        headers: {
                            "Authorization":
                                token
                        }
                    }
                );

            const datos =
                await respuesta.json();

            if (respuesta.ok) {

                cargarItems();

            } else {

                alert(
                    datos.mensaje
                );
            }

        } catch (error) {

            console.error(
                "Error al eliminar:",
                error
            );
        }
    };

// =========================
// CERRAR SESIÓN
// =========================

btnCerrarSesion.addEventListener(
    "click",
    () => {

        localStorage.removeItem(
            "token"
        );

        window.location.href =
            "login.html";
    }
);

// =========================
// CARGA INICIAL
// =========================

cargarItems();

// =========================
// API EXTERNA DIVISAS
// =========================

const btnConsultarDivisa =
    document.getElementById(
        "btnConsultarDivisa"
    );

const resultadoDivisa =
    document.getElementById(
        "resultadoDivisa"
    );

if (
    btnConsultarDivisa
) {

    btnConsultarDivisa.addEventListener(
        "click",
        async () => {

            try {

                const respuesta =
                    await fetch(
                        "https://open.er-api.com/v6/latest/USD"
                    );

                const datos =
                    await respuesta.json();

                resultadoDivisa.innerHTML = `

                    <div class="item-card">

                        <div class="item-badge">

                            API REST Externa

                        </div>

                        <h3>

                            Conversión USD → MXN

                        </h3>

                        <p>

                            <strong>

                                1 USD =

                            </strong>

                            ${datos.rates.MXN}
                            MXN

                        </p>

                    </div>

                `;

            } catch (error) {

                console.error(
                    "Error al consultar divisa:",
                    error
                );

                resultadoDivisa.innerHTML = `

                    <div class="item-card">

                        <p>

                            Error al consultar el tipo de cambio.

                        </p>

                    </div>

                `;

            }

        }

    );

}