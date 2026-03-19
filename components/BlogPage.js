export class BlogPage extends HTMLElement {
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
            const [mainStyles, blogStyles] = await Promise.all([
                fetch("/bootstrap/css/bootstrap.min.css").then((res) => res.text()),
                fetch("/css/blog.css").then((res) => res.text()),
            ]);
            style.textContent = mainStyles + blogStyles;
        } catch (error) {
            console.error("Error loading styles:", error);
        }
    }

    render() {
        const template = document.getElementById("blog-template");
        if (template) {
            this.shadowRoot.appendChild(template.content.cloneNode(true));
        } else {
            console.error("Template with id 'blog-template' not found.");
        }
    }
}