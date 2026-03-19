import Router from "./services/Router.js";
import { AboutPage } from "./components/AboutPage.js";
import { BlogPage } from "./components/BlogPage.js";
import { NotFoundPage } from "./components/NotFoundPage.js";
import { ServicesPage } from "./components/ServicesPage.js";

customElements.define("about-page", AboutPage);
customElements.define("blog-page", BlogPage);
customElements.define("not-found-page", NotFoundPage);
customElements.define("services-page", ServicesPage);

window.app = {};
app.router = Router;

window.addEventListener("DOMContentLoaded", () => {
    Router.init();
});