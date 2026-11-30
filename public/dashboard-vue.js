const { createApp } = Vue;

createApp({

    data() {

        return {

            nombre: "",
            descripcion: "",

            items: [],

            resultadoDivisa: "",

            modoEdicion: false,

            idEditar: null

        };

    },

    async mounted() {

        this.cargarItems();

    },

    methods: {

        async cargarItems() {

            try {

                const respuesta =
                    await fetch(
                        "/api/items"
                    );

                this.items =
                    await respuesta.json();

            } catch (error) {

                console.error(
                    "Error al cargar items:",
                    error
                );

            }

        },

        async guardarItem() {

            const token =
                localStorage.getItem(
                    "token"
                );

            try {

                let url =
                    "/api/items";

                let metodo =
                    "POST";

                if (this.modoEdicion) {

                    url =
                        `/api/items/${this.idEditar}`;

                    metodo =
                        "PUT";

                }

                const respuesta =
                    await fetch(
                        url,
                        {
                            method: metodo,

                            headers: {
                                "Content-Type":
                                    "application/json",

                                "Authorization":
                                    token
                            },

                            body: JSON.stringify({
                                nombre: this.nombre,
                                descripcion: this.descripcion
                            })
                        }
                    );

                if (respuesta.ok) {

                    this.nombre = "";
                    this.descripcion = "";

                    this.modoEdicion = false;
                    this.idEditar = null;

                    this.cargarItems();
                }

            } catch (error) {

                console.error(error);

            }

        },

        editarItem(item) {

            this.nombre =
                item.nombre;

            this.descripcion =
                item.descripcion;

            this.idEditar =
                item._id;

            this.modoEdicion =
                true;

        },

        async eliminarItem(id) {

            const token =
                localStorage.getItem(
                    "token"
                );

            try {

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

                this.cargarItems();

            } catch (error) {

                console.error(
                    "Error al eliminar:",
                    error
                );

            }

        },

        async consultarDivisa() {

            try {

                const respuesta =
                    await fetch(
                        "https://api.exchangerate-api.com/v4/latest/USD"
                    );

                const datos =
                    await respuesta.json();

                this.resultadoDivisa =
                    `1 USD = ${datos.rates.MXN} MXN`;

            } catch (error) {

                this.resultadoDivisa =
                    "Error al consultar la divisa";

            }

        },

        cerrarSesion() {

            localStorage.removeItem(
                "token"
            );

            window.location.href =
                "login.html";

        }

    }

}).mount("#app");