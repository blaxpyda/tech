const Router = {
    init: () => {
        // Set up event listener for browser navigation
        window.addEventListener("popstate", event => {
            Router.go(event.state.route, false);
        });
        // Handle initial page load
        Router.go(location.pathname);
    },
    go: (route, addToHistory = true) => {
        console.log(`Navigating to ${route}`);

        if (addToHistory) {
            history.pushState({ route }, '', route);
        }

        let pageElement = null;
        switch (route) {
            case "/":
                pageElement = document.createElement("about-page");
                break;
            case "/services":
                pageElement = document.createElement("services-page");
                break;
            case "/blog":
                pageElement = document.createElement("blog-page");
                break;
            default:
                pageElement = document.createElement("not-found-page");
                break;
        }

        if (pageElement) {
            const main = document.querySelector("main");
            main.innerHTML = "";
            main.appendChild(pageElement);
            window.scrollTo(0, 0);
        }
    }
};

export default Router;