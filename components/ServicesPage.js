export class ServicesPage extends HTMLElement {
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
            const [mainStyles, servicesStyles] = await Promise.all([
                fetch("/bootstrap/css/bootstrap.min.css").then((res) => res.text()),
                fetch("/css/services.css").then((res) => res.text()),
            ]);
            style.textContent = mainStyles + servicesStyles;
        } catch (error) {
            console.error("Error loading styles:", error);
        }
    }

    render() {
        const template = document.getElementById("services-template");
        if (template) {
            this.shadowRoot.appendChild(template.content.cloneNode(true));
        } else {
            console.error("Template with id 'services-template' not found.");
        }
    }
}