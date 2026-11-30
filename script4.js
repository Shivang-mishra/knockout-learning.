function LoginViewModel() {
    this.username = ko.observable("");
    this.password = ko.observable("");
    this.islogedIn = ko.observable(false);
    this.loggedInUser = ko.observable("");
    this.errorMessage = ko.observable("");

    this.login = () => {
        const enteredUsername = this.username().trim();
        const enteredPassword = this.password();

        if (enteredUsername === "admin" && enteredPassword === "12345") {
            this.loggedInUser(enteredUsername);
            this.islogedIn(true);
            this.errorMessage("");
        } else {
            this.errorMessage("Invalid username or password!");
        }
    };

    this.logout = () => {
        this.islogedIn(false);
        this.username("");
        this.password("");
        this.loggedInUser("");
        this.errorMessage("");
    };
}

ko.applyBindings(new LoginViewModel());