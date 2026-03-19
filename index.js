const baseUri = "https://firsttry.azurewebsites.net";

Vue.createApp({

    data() {
        return {
            beers: [],
            currentIndex: 0,
            editing: false,
            adding: false,

            editBeer: {
                id: null,
                brand: "",
                volume: 0,
                imageUrl: ""
            },

            newBeer: {
                brand: "",
                volume: 0,
                imageUrl: ""
            }

        }
    },

    async mounted() {

        const response = await fetch(baseUri + "/api/beers");
        const data = await response.json();

        this.beers = data;
    },

    methods: {

        // Navigates to the next beer in the list, wrapping around to the start if at the end.
        nextBeer() {
            this.currentIndex =
                (this.currentIndex + 1) % this.beers.length;
        },

        prevBeer() {
            this.currentIndex =
                (this.currentIndex - 1 + this.beers.length) % this.beers.length;
        },

        // Initiates the editing process for a beer by setting the editing flag and copying the beer's data to editBeer.
        startEdit(beer) {
            this.editing = true;
            this.editBeer = { ...beer };
        },

        cancelEdit() {
            this.editing = false;
            this.editBeer = {
                id: null,
                brand: "",
                volume: 0,
                imageUrl: ""
            };
        },

        async saveEdit() {
            try {
                const response = await fetch(baseUri + "/api/beers/" + this.editBeer.id, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body : JSON.stringify(this.editBeer)
                });
                this.editing = false;
                
                const Response = await fetch(baseUri + "/api/beers");
                this.beers = await Response.json();
            } catch (error) {
                console.error("Error updating beer:", error);
            }
        },

        //Add beer
        async addBeer() {
            
                await fetch(baseUri + "/api/beers", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body : JSON.stringify(this.newBeer)
                });
                this.newBeer = {
                    brand: "",
                    volume: 0,
                    imageUrl: ""
                };

                this.adding = false;

                const Response = await fetch(baseUri + "/api/beers");
                this.beers = await Response.json();

        },

        async deleteBeer(id) {
                await fetch(baseUri + "/api/beers/" + id, {
                    method: "DELETE"
                });
                const Response = await fetch(baseUri + "/api/beers");
                this.beers = await Response.json();
            }

    }

}).mount("#app");