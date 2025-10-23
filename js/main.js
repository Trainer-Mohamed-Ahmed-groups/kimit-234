var output = document.getElementById("output"),
    loading = document.getElementById("loading");

console.log(output)

var usersRequest = new XMLHttpRequest();


usersRequest.open("GET", "https://jsonplaceholder.typicode.com/users");
usersRequest.send()

usersRequest.onreadystatechange = function () {
    if (this.readyState === 4 && this.status === 200) {
        loading.classList.add('d-none')
        var response = JSON.parse(this.response);
        console.log(response)

        for (let index = 0; index < response.length; index++) {
            const user = response[index];
            output.innerHTML +=
                `
            <div class="col-4">
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">${user.name}</h5>
                        <h6 class="card-subtitle mb-2 text-body-secondary">${user.email}</h6>
                        <a class="card-link" href=${'/single-user.html?id=' + user.id}>Show details</a>
                    </div>
                </div>
            </div>`
        }
    }
}
