const { createApp } = Vue;

createApp({

    data() {

        return {

            nombre: "",
            descripcion: "",

            items: [],

            resultadoDivisa: ""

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

                                nombre:
                                    this.nombre,

                                descripcion:
                                    this.descripcion

                            })

                        }
                    );

                if (respuesta.ok) {

                    this.nombre = "";
                    this.descripcion = "";

                    this.cargarItems();

                }

            } catch (error) {

                console.error(
                    "Error al guardar:",
                    error
                );

            }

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