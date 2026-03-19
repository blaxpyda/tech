export class AboutPage extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
        await this.initialiseStyles();
        this.render();
    }

    async initialiseStyles() {
        const style = document.createElement("style");
        this.shadowRoot.appendChild(style);

        try {
            const mainStyles = await fetch("/assets/bootstrap/css/bootstrap.min.css").then((res) => res.text());
            style.textContent = mainStyles;
        } catch (err) {
            console.error(err);
        }
    }

    render() {
        const template = document.getElementById("about-us-template");
        const content = template.content.cloneNode(true);
        this.shadowRoot.appendChild(content);
    }
}