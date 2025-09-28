import { ILoadingScreen } from "@babylonjs/core";

export class CustomLoading implements ILoadingScreen {
    public loadingUIBackgroundColor = "#000"; // background color
    public loadingUIText: string; 

    private _div!: HTMLDivElement;

    constructor(loadingText: string) {
        this.loadingUIText = loadingText;
    }

    displayLoadingUI() {
        // Create container
        this._div = document.createElement("div");
        this._div.id = "customLoadingScreenDiv";
        this._div.style.position = "absolute";
        this._div.style.top = "0";
        this._div.style.left = "0";
        this._div.style.width = "100%";
        this._div.style.height = "100%";
        this._div.style.background = "#000"; // black background
        this._div.style.display = "flex";
        this._div.style.flexDirection = "column";
        this._div.style.justifyContent = "center";
        this._div.style.alignItems = "center";
        this._div.style.zIndex = "9999";

        // Add your logo
        const logo = document.createElement("img");
        logo.src = "textures/mylogo.png"; // your logo file
        logo.style.width = "150px";
        logo.style.marginBottom = "20px";

        // Add loading text
        const text = document.createElement("div");
        text.style.color = "white";
        text.style.fontFamily = "Arial";
        text.style.fontSize = "20px";
        text.innerText = this.loadingUIText;

        const spinner = document.createElement("div");
        spinner.className = "spinner";


        // this._div.appendChild(logo);
        this._div.appendChild(spinner);
        this._div.appendChild(text);
        document.body.appendChild(this._div);
    }

    hideLoadingUI() {
        if (this._div) {
            document.getElementById("customLoadingScreenDiv")!.style.display = "none";
            this._div.remove();
        }
    }

}