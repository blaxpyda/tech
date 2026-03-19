export class NotFoundPage extends HTMLElement {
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
            const mainStyles = await fetch("/bootstrap/css/bootstrap.min.css").then((res) => res.text());
            style.textContent = mainStyles;
        } catch (error) {
            console.error("Error loading styles:", error);
        }
    }

    render() {
        const template = document.getElementById("not-found-template");
        if (template) {
            this.shadowRoot.appendChild(template.content.cloneNode(true));
        } else {
            console.error("Template with id 'not-found-template' not found.");
        }
    }
}